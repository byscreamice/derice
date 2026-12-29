import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Phone, Box } from 'lucide-react'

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

export default function HeroSection({ onOpen3D }) {
  const [index, setIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [shouldReduceMotion])

  return (
    <section
      id="home"
      className="relative flex min-h-[72vh] w-full flex-col items-center justify-center overflow-hidden bg-black px-6 py-24 lg:min-h-[78vh] lg:px-16"
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={SLIDES[index].src}
          src={SLIDES[index].src}
          alt={SLIDES[index].alt}
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.03 }}
          animate={{ opacity: 0.46, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 1.2, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75"
      />

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative z-10 flex max-w-[780px] flex-col items-center text-center"
      >
        <p className="font-display text-[13px] font-medium uppercase tracking-[0.28em] text-[#92BADC] sm:text-[15px]">
          Thai &amp; Japanese Cuisine
        </p>

        <h1 className="mt-3 font-display text-[72px] leading-[0.95] font-bold uppercase tracking-[0.06em] text-white sm:text-[96px] lg:text-[118px]">
          DE RICE
        </h1>

        <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.3em] text-white/90 sm:text-[13px]">
          Johnston, Iowa
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="flex h-[52px] min-w-[172px] items-center justify-center rounded-[2px] bg-[#1B75BC] px-8 font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#15629E]"
          >
            Our Menu
          </motion.a>
          <motion.a
            href="tel:+1-515-635-0682"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="flex h-[52px] min-w-[172px] items-center justify-center gap-2.5 rounded-[2px] border border-white/80 bg-transparent px-8 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-white hover:text-black"
          >
            <Phone size={15} strokeWidth={1.6} />
            <span>Call Now!</span>
          </motion.a>
          {onOpen3D && (
            <button
              type="button"
              onClick={onOpen3D}
              className="flex h-[52px] items-center justify-center gap-2 rounded-[2px] border border-[#EAA422]/80 bg-transparent px-7 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-[#EAA422] transition-colors duration-200 hover:bg-[#EAA422] hover:text-white cursor-pointer"
            >
              <Box size={15} strokeWidth={1.7} />
              <span>View 3D Dishes</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  )
}
