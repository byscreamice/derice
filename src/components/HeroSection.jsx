import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Phone, ChevronLeft, ChevronRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]
const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

const SLIDES = [
  {
    src: './images/derice/hero-sushi.jpg',
    alt: 'Nigiri sushi platter on a wooden board with bamboo mat and chopsticks',
  },
  {
    src: './images/derice/hero-curry.jpg',
    alt: 'Bowl of Thai red curry with fresh herbs and pea eggplants on rustic wood',
  },
]

export default function HeroSection() {
  const [index, setIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [shouldReduceMotion])

  const goPrev = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  const goNext = () => setIndex((prev) => (prev + 1) % SLIDES.length)

  return (
    <section
      id="home"
      className="relative flex min-h-[76vh] w-full flex-col items-center justify-center overflow-hidden bg-black px-6 py-24 lg:min-h-[82vh] lg:px-16"
    >
      {/* Full-bleed 2-slide real De Rice Hero Photography */}
      <AnimatePresence mode="sync">
        <motion.img
          key={SLIDES[index].src}
          src={SLIDES[index].src}
          alt={SLIDES[index].alt}
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
          animate={{ opacity: 0.42, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 1.1, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Subtle vertical vignette for crisp WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70"
      />

      {/* Center Content */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative z-10 flex max-w-[780px] flex-col items-center text-center"
      >
        <div className="mb-4 flex items-center justify-center gap-4 sm:gap-6">
          <img
            src="./images/derice/hero-emblem.png"
            alt=""
            aria-hidden="true"
            className="h-14 w-14 object-contain sm:h-18 sm:w-18"
          />
          <h1 className="font-display text-[64px] leading-none font-normal tracking-[0.06em] text-white sm:text-[88px] lg:text-[104px]">
            DE RICE
          </h1>
        </div>

        <p className="text-[13px] font-semibold tracking-[0.3em] text-[#92BADC] sm:text-[15px]">
          THAI &amp; JAPANESE CUISINE
        </p>

        <p className="mt-3 text-[12px] font-medium tracking-[0.26em] text-white sm:text-[13px]">
          - JOHNSTON, IOWA -
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="flex h-[50px] min-w-[168px] items-center justify-center rounded-[2px] bg-[#1B75BC] px-8 text-[12px] font-semibold tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#15629E]"
          >
            OUR MENU
          </motion.a>
          <motion.a
            href="tel:+1-515-635-0682"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="flex h-[50px] min-w-[168px] items-center justify-center gap-2 rounded-[2px] border-2 border-[#1B75BC] bg-white px-8 text-[12px] font-semibold tracking-[0.18em] text-black transition-colors duration-200 hover:bg-[#C52D27] hover:border-[#C52D27] hover:text-white"
          >
            <Phone size={14} strokeWidth={1.7} />
            <span>CALL NOW!</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Slide Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous hero photo"
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-black/40 hover:text-white cursor-pointer sm:left-8"
      >
        <ChevronLeft size={24} strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next hero photo"
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-black/40 hover:text-white cursor-pointer sm:right-8"
      >
        <ChevronRight size={24} strokeWidth={1.5} />
      </button>

      {/* Minimal Dots */}
      <div className="absolute bottom-14 z-10 flex items-center gap-2.5">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`View slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              i === index ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Original subtle white torn-paper seam */}
      <img
        src="./images/derice/torn-divider.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px left-0 h-[36px] w-full object-cover object-bottom sm:h-[48px]"
      />
    </section>
  )
}
