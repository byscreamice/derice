import { GoogleGenAI } from '@google/genai'

const KEY_MAP = {
  KeyW: 'key_w',
  KeyA: 'key_a',
  KeyS: 'key_s',
  KeyD: 'key_d',
  ArrowUp: 'arrow_up',
  ArrowDown: 'arrow_down',
  ArrowLeft: 'arrow_left',
  ArrowRight: 'arrow_right',
}

/**
 * Downscales and compresses a local image URL into a 16:9 JPEG base64 string
 * strictly under 42 KB raw bytes so the WebRTC SCTP DataChannel JSON payload
 * stays well beneath the 65,536-byte (64 KB) cap.
 */
async function compressReferenceImage(imageUrl) {
  const img = new Image()
  img.crossOrigin = 'anonymous'
  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = () => reject(new Error(`Could not load reference image: ${imageUrl}`))
    img.src = imageUrl
  })

  const canvas = document.createElement('canvas')
  const width = 640
  const height = 360
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  // Center-crop to 16:9
  const imgRatio = img.width / img.height
  const targetRatio = width / height
  let sx = 0
  let sy = 0
  let sw = img.width
  let sh = img.height
  if (imgRatio > targetRatio) {
    sw = img.height * targetRatio
    sx = (img.width - sw) / 2
  } else {
    sh = img.width / targetRatio
    sy = (img.height - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height)

  for (let quality = 0.72; quality >= 0.3; quality -= 0.08) {
    const dataUrl = canvas.toDataURL('image/jpeg', quality)
    const base64 = dataUrl.split(',')[1]
    const rawBytes = Math.floor((base64.length * 3) / 4)
    if (rawBytes < 42_000) {
      return { mime_type: 'image/jpeg', data: base64 }
    }
  }
  const fallback = canvas.toDataURL('image/jpeg', 0.25).split(',')[1]
  return { mime_type: 'image/jpeg', data: fallback }
}

/**
 * Starts a real-time interactive Genie 4 (models/genie-4) WebRTC world session.
 * Never exposes GEMINI_API_KEY; fetches an interaction-scoped ephemeral token
 * from /api/genie-session and authenticates with it.
 */
export async function startGenieWorld({ videoEl, promptText, referenceImageUrl, onStatus, onError }) {
  onStatus?.('connecting')

  const resp = await fetch('/api/genie-session', { method: 'POST' })
  if (!resp.ok) {
    let message = 'Live Genie 4 server endpoint is unavailable.'
    try {
      const data = await resp.json()
      if (data?.error) message = data.error
    } catch {
      // Static hosting returns HTML/404 for /api/genie-session
    }
    const err = new Error(message)
    err.status = resp.status
    throw err
  }

  const { interactionId, authToken } = await resp.json()

  const clientAi = new GoogleGenAI({
    apiKey: authToken,
    apiVersion: 'v1beta',
  })

  const session = await clientAi.interactions.connect(
    interactionId,
    { transport: 'webrtc', api_version: 'v1beta' },
    { timeout_ms: 30_000 }
  )

  session.transport.setVideoElement(videoEl)

  let stopped = false
  const eventLoop = (async () => {
    try {
      for await (const event of session.receive()) {
        if (event.event_type === 'error') {
          onError?.(event.error?.message || 'Genie 4 stream error')
        } else if (event.event_type === 'interaction.completed') {
          if (!stopped) onStatus?.('ended')
          break
        }
      }
    } catch (err) {
      if (!stopped) {
        onError?.(err?.message || 'Genie 4 connection closed.')
        onStatus?.('ended')
      }
    }
  })()

  // Mandatory first client event: world_setup with top-level reference_image
  const setupPayload = {
    event_type: 'world_setup',
    world_prompt: { text: promptText },
  }

  if (referenceImageUrl) {
    try {
      setupPayload.reference_image = await compressReferenceImage(referenceImageUrl)
    } catch {
      // Proceed with text-only world_setup if reference image fails compression
    }
  }

  await session.send(setupPayload)
  onStatus?.('live')

  const heldKeys = new Set()

  const onKeyDown = (e) => {
    if (e.repeat) return
    const tag = document.activeElement?.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return
    const input = KEY_MAP[e.code]
    if (!input || heldKeys.has(input)) return
    e.preventDefault()
    heldKeys.add(input)
    void session
      .send({ event_type: 'user_action', action: 'key_down', input })
      .catch(() => {})
  }

  const onKeyUp = (e) => {
    const input = KEY_MAP[e.code]
    if (!input || !heldKeys.delete(input)) return
    e.preventDefault()
    void session
      .send({ event_type: 'user_action', action: 'key_up', input })
      .catch(() => {})
  }

  const releaseAllKeys = () => {
    for (const input of heldKeys) {
      void session
        .send({ event_type: 'user_action', action: 'key_up', input })
        .catch(() => {})
    }
    heldKeys.clear()
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', releaseAllKeys)

  const sendDirection = (input) => {
    if (stopped) return
    void session
      .send({ event_type: 'user_action', action: 'key_click', input })
      .catch(() => {})
  }

  return {
    steer: (text) => {
      if (stopped) return Promise.resolve()
      return session.send(text)
    },
    sendDirection,
    stop: async () => {
      if (stopped) return
      stopped = true
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', releaseAllKeys)
      releaseAllKeys()
      try {
        // Explicit complete() ends server-side generation and billing immediately
        await session.complete()
      } catch {
        await session.cancel().catch(() => {})
      }
      await eventLoop
      onStatus?.('idle')
    },
  }
}
