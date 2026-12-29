import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Play, Square, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

const SCENES = [
  {
    id: 'dining-room',
    label: 'Dining Room',
    image: './images/derice/interior-booths.jpg',
    prompt:
      'First-person calm walking view inside De Rice Thai and Japanese restaurant dining room in Johnston, Iowa. Warm pendant lighting over dark booths, white geometric partition wall, wooden tables set for dinner. Audio: subtle footsteps on hardwood, quiet ambient room tone, distant soft clink of ceramic plates.',
    steerPrompt: 'Walk gently down the center aisle between the dining booths toward the sushi bar.',
  },
  {
    id: 'sushi-bar',
    label: 'Sushi Bar',
    image: './images/derice/interior-sushi-mural.jpg',
    prompt:
      'First-person view approaching the sushi bar counter at De Rice restaurant beneath a vibrant Japanese mural of fish, Mount Fuji, and a torii gate. Warm glowing display case with fresh fish. Audio: soft footsteps, gentle knife tap on wooden cutting board, quiet evening ambiance.',
    steerPrompt: 'Step closer to the sushi bar counter and admire the Japanese mural above.',
  },
  {
    id: 'bar-counter',
    label: 'Bar & Lounge',
    image: './images/derice/interior-bar-counter.jpg',
    prompt:
      'First-person view beside the curved wavy-front bar counter with tall wooden barstools and a softly backlit shelf inside De Rice Thai and Japanese restaurant. Audio: faint clink of glassware, soft wood creak, calm evening warmth.',
    steerPrompt: 'Pan slowly along the backlit bar counter and curved seating area.',
  },
  {
    id: 'storefront',
    label: 'Storefront',
    image: './images/derice/exterior-storefront.jpg',
    prompt:
      'First-person arrival view outside the brick storefront of De Rice restaurant in Johnston, Iowa, glowing glass double doors and warm interior light inviting guests inside. Audio: gentle outdoor breeze, footsteps on sidewalk pavement.',
    steerPrompt: 'Walk calmly through the glass double doors into the warm dining room.',
  },
]

export default function LiveWorldSection() {
  const shouldReduceMotion = useReducedMotion()
  const videoRef = useRef(null)
  const controllerRef = useRef(null)

  const [sceneIndex, setSceneIndex] = useState(0)
  const [status, setStatus] = useState('idle') // idle | connecting | live | preview | ended
  const [muted, setMuted] = useState(false)
  const [notice, setNotice] = useState('')

  const activeScene = SCENES[sceneIndex]

  useEffect(() => {
    return () => {
      if (controllerRef.current) {
        void controllerRef.current.stop()
        controllerRef.current = null
      }
    }
  }, [])

  // Auto-cycle smoothly during static photographic preview mode
  useEffect(() => {
    if (status !== 'preview' || shouldReduceMotion) return
    const timer = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % SCENES.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [status, shouldReduceMotion])

  async function handleEnter() {
    setNotice('')
    if (!videoRef.current) return

    try {
      const { startGenieWorld } = await import('../lib/genieClient.js')
      const controller = await startGenieWorld({
        videoEl: videoRef.current,
        promptText: activeScene.prompt,
        referenceImageUrl: activeScene.image,
        onStatus: (next) => setStatus(next),
        onError: (msg) => setNotice(msg),
      })
      controllerRef.current = controller
    } catch {
      // Gracefully fall back to the smooth real-photo walkthrough when no backend token server is running
      setStatus('preview')
    }
  }

  async function handleStop() {
    if (controllerRef.current) {
      await controllerRef.current.stop()
      controllerRef.current = null
    }
    setStatus('idle')
    setNotice('')
  }

  function handleSelectScene(idx) {
    setSceneIndex(idx)
    if (status === 'live' && controllerRef.current) {
      void controllerRef.current.steer(SCENES[idx].steerPrompt)
    }
  }

  function handleStep(input) {
    if (status === 'live' && controllerRef.current) {
      controllerRef.current.sendDirection(input)
      return
    }
    if (input === 'arrow_right' || input === 'key_d' || input === 'arrow_up' || input === 'key_w') {
      setSceneIndex((prev) => (prev + 1) % SCENES.length)
    } else {
      setSceneIndex((prev) => (prev - 1 + SCENES.length) % SCENES.length)
    }
  }

  return (
    <section
      id="tour"
      className="w-full bg-[#121210] px-6 py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[44px] leading-[1.05] font-normal text-white sm:text-[54px]">
              Step Inside De Rice
            </h2>
            <p className="mt-2 max-w-[540px] text-[15px] leading-[24px] text-[#B5ADA0]">
              Explore our Johnston dining room, sushi bar, and lounge before you visit.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => handleSelectScene(idx)}
                className={`rounded-[2px] px-4 py-2 text-[12px] font-medium tracking-[0.08em] transition-colors cursor-pointer ${
                  idx === sceneIndex
                    ? 'bg-[#EAA422] text-white'
                    : 'border border-[#2C2A25] bg-[#1A1916] text-[#F5EFE6] hover:border-[#EAA422]'
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>

        {/* 16:9 Interactive World Viewport */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#2C2A25] bg-black shadow-[0_28px_72px_rgba(0,0,0,0.55)]">
          {/* Live Genie 4 WebRTC Video Track */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted={muted}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              status === 'live' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />

          {/* Real De Rice Interior / Storefront Reference View & Smooth Preview Mode */}
          {status !== 'live' && (
            <AnimatePresence mode="sync">
              <motion.img
                key={activeScene.image}
                src={activeScene.image}
                alt={activeScene.label}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: status === 'preview' ? 1.02 : 1.0 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: status === 'preview' ? 1.08 : 1.0,
                      }
                }
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.7, ease: EASE },
                  scale: { duration: 5.2, ease: 'linear' },
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          )}

          {/* Soft bottom gradient for control legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20"
          />

          {/* Idle Start Overlay */}
          {(status === 'idle' || status === 'ended') && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                type="button"
                onClick={handleEnter}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="flex h-[54px] items-center gap-3 rounded-[2px] bg-[#1B75BC] px-9 text-[13px] font-semibold tracking-[0.14em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#15629E] cursor-pointer"
              >
                <Play size={16} fill="currentColor" />
                <span>ENTER VIRTUAL TOUR</span>
              </motion.button>
            </div>
          )}

          {/* Connecting state */}
          {status === 'connecting' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/45">
              <span className="text-[13px] font-medium tracking-[0.18em] text-white">
                CONNECTING...
              </span>
            </div>
          )}

          {/* Bottom Controls Bar */}
          <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
            <div>
              <p className="font-display text-[26px] font-medium text-white sm:text-[32px]">
                {activeScene.label}
              </p>
              {status === 'live' && (
                <p className="text-[12px] tracking-[0.06em] text-white/80">
                  Use WASD or arrow keys to look around
                </p>
              )}
              {notice && (
                <p className="mt-1 text-[12px] text-[#F9D371]">{notice}</p>
              )}
            </div>

            {(status === 'live' || status === 'preview') && (
              <div className="flex items-center gap-2">
                {/* Compact directional controls */}
                <div className="flex items-center gap-1 rounded-[2px] border border-white/20 bg-black/55 p-1 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => handleStep('arrow_left')}
                    aria-label="Turn left"
                    className="flex h-8 w-8 items-center justify-center rounded-[2px] text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep('arrow_up')}
                    aria-label="Step forward"
                    className="flex h-8 w-8 items-center justify-center rounded-[2px] text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep('arrow_down')}
                    aria-label="Step back"
                    className="flex h-8 w-8 items-center justify-center rounded-[2px] text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronDown size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep('arrow_right')}
                    aria-label="Turn right"
                    className="flex h-8 w-8 items-center justify-center rounded-[2px] text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                {status === 'live' && (
                  <button
                    type="button"
                    onClick={() => setMuted((prev) => !prev)}
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                    className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleStop}
                  className="flex h-10 items-center gap-2 rounded-[2px] bg-[#C52D27] px-4 text-[12px] font-semibold tracking-[0.1em] text-white transition-colors hover:bg-[#ad2621] cursor-pointer"
                >
                  <Square size={12} fill="currentColor" />
                  <span>END</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
