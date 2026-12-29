import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'
const EASE = [0.22, 1, 0.36, 1]

export default function HeroSection({ reducedMotion }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Subtle GPU-accelerated scroll depth separating the real food plates
  const mainY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 40])
  const insetY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -28])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#121210] px-6 pt-28 pb-20 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Copy */}
        <div className="flex flex-col items-start lg:col-span-5">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-display mb-5 text-[14px] font-medium uppercase tracking-[0.24em] text-[#92BADC]"
          >
            Johnston, Iowa · Thai &amp; Japanese Cuisine
          </motion.p>

          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
            className="font-display text-[clamp(3.2rem,6.4vw,5.75rem)] leading-[0.94] font-bold uppercase tracking-[0.02em] text-white"
          >
            Crafted Fire.
            <br />
            Quiet Blade.
          </motion.h1>

          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="mt-7 max-w-[440px] text-[16px] leading-[1.7] text-[#D1D5DB]"
          >
            Hand-pressed sushi, aromatic Thai curries, and strong brewed Thai coffee
            served fresh in a warm, welcoming Johnston dining room.
          </motion.p>

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#1B75BC] px-8 font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#15629E]"
            >
              <span>Order Online</span>
              <ArrowUpRight size={17} strokeWidth={2} />
            </a>

            <a
              href="tel:+1-515-635-0682"
              className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/45 bg-[#121210] px-8 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#121210]"
            >
              <span>Call&nbsp;515-635-0682</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Real De Rice Food Photography with crisp pop-up reveal & scroll depth */}
        <div className="relative lg:col-span-7">
          <motion.div
            style={{ y: mainY }}
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: EASE }}
            className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#2C2A25] bg-[#181815] shadow-[0_28px_72px_rgba(0,0,0,0.55)] will-change-transform"
          >
            <img
              src="./images/derice/hero-sushi.jpg"
              alt="Bowl of Thai red curry with fresh herbs and pea eggplants"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Overlapping real Nigiri Platter inset */}
          <motion.div
            style={{ y: insetY }}
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
            className="mt-4 w-full sm:mt-0 sm:w-[48%] sm:absolute sm:-bottom-10 sm:-left-8 overflow-hidden rounded-[4px] border-2 border-[#121210] bg-[#181815] shadow-[0_20px_48px_rgba(0,0,0,0.65)] will-change-transform"
          >
            <img
              src="./images/derice/hero-curry.jpg"
              alt="Assorted nigiri sushi platter on a wooden board"
              className="aspect-[16/10] w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
