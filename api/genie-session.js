import { GoogleGenAI } from '@google/genai'

/**
 * Serverless API handler for minting a Genie 4 (models/genie-4) Live Interaction
 * and short-lived ephemeral auth token. Compatible with Vercel/Node runtimes.
 *
 * Security: GEMINI_API_KEY stays strictly server-side. Only the interactionId
 * and interaction-scoped ephemeral auth_token ("auth_tokens/...") are returned.
 */
export async function createGenieSession() {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on this server.')
    err.code = 'NOT_CONFIGURED'
    throw err
  }

  const serverAi = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
  })

  const interaction = await serverAi.interactions.create(
    {
      model: 'models/genie-4',
      api_version: 'v1beta',
    },
    { timeout_ms: 30_000 }
  )

  try {
    const tokenResp = await serverAi.interactions.authTokens.create(
      interaction.id,
      { api_version: 'v1beta' },
      { timeout_ms: 30_000 }
    )

    return {
      interactionId: interaction.id,
      authToken: tokenResp.auth_token,
    }
  } catch (err) {
    await serverAi.interactions
      .cancel(interaction.id, { api_version: 'v1beta' }, { timeout_ms: 15_000 })
      .catch(() => {})
    throw err
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  try {
    const session = await createGenieSession()
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify(session))
  } catch (err) {
    const isUnconfigured = err?.code === 'NOT_CONFIGURED'
    res.statusCode = isUnconfigured ? 503 : 500
    res.setHeader('Content-Type', 'application/json')
    res.end(
      JSON.stringify({
        configured: !isUnconfigured,
        error: isUnconfigured
          ? 'Live Genie 4 session requires GEMINI_API_KEY configured on the server.'
          : err?.message || 'Failed to create Genie 4 session.',
      })
    )
  }
}
