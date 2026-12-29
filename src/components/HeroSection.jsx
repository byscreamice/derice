import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, Phone, ArrowDown } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

export default function HeroSection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Smooth GPU-accelerated 3D orbit/tilt scrub as the user scrolls past the hero
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 10])
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -6])
  const scale = useTransform(scrollYProgress, [0, 1], [1, shouldReduceMotion ? 1 : 0.94])
  const dishY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 38])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, shouldReduceMotion ? 1 : 0.65])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex w-full flex-col items-center overflow-hidden bg-[#121210] px-6 pt-14 pb-20 lg:px-16 lg:pt-16 lg:pb-24"
    >
      {/* Editorial Header */}
      <motion.div
        style={{ opacity: heroOpacity }}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex max-w-[880px] flex-col items-center gap-4 text-center"
      >
        <span className="text-[12px] font-medium tracking-[0.28em] text-white">
          - JOHNSTON, IOWA -
        </span>
        <h1 className="font-display text-[64px] leading-[0.94] font-normal tracking-[0.06em] text-white sm:text-[84px] lg:text-[104px]">
          DE RICE
        </h1>
        <p className="text-[13px] font-medium tracking-[0.32em] text-[#92BADC] sm:text-[14px]">
          THAI &amp; JAPANESE CUISINE
        </p>
      </motion.div>

      {/* Tactile CTA Buttons */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
        className="mt-9 flex flex-wrap items-center justify-center gap-4"
      >
        <motion.a
          href="#menu"
          whileHover={shouldReduceMotion ? undefined : { y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="flex h-[52px] items-center justify-center gap-2.5 rounded-[2px] bg-[#1B75BC] px-9 text-[12px] font-semibold tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#15629E]"
        >
          <span>OUR MENU</span>
          <ArrowRight size={15} strokeWidth={1.6} />
        </motion.a>
        <motion.a
          href="tel:515-635-0682"
          whileHover={shouldReduceMotion ? undefined : { y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="flex h-[52px] items-center justify-center gap-2.5 rounded-[2px] border-2 border-[#1B75BC] bg-white px-8 text-[12px] font-semibold tracking-[0.18em] text-black transition-colors duration-200 hover:bg-[#F4F2EE]"
        >
          <Phone size={14} strokeWidth={1.6} className="text-[#1B75BC]" />
          <span>CALL NOW!</span>
        </motion.a>
      </motion.div>

      {/* 3D Food Showcase Stage */}
      <div
        className="mt-11 flex w-full max-w-[1240px] flex-col items-center gap-5"
        style={{ perspective: '1400px' }}
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            scale,
            y: dishY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full aspect-[16/9] max-h-[560px] overflow-hidden rounded-[4px] border border-[#2C2A25] bg-[#121210] shadow-[0_32px_80px_rgba(0,0,0,0.65)] will-change-transform"
        >
          <img
            src="./images/hero-3d-food.jpg"
            alt="Steaming ceramic bowl of Thai red curry garnished with fresh Thai basil and chili alongside a slate plate of glossy salmon nigiri and dragon roll"
            className="h-full w-full object-cover"
          />

          {/* Subtle rising steam particles overlay (disabled when reduced motion is enabled) */}
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="steam-wisp absolute left-[28%] top-[24%] h-28 w-16 rounded-full bg-gradient-to-t from-transparent via-[#F5EFE6]/15 to-transparent blur-2xl"
                style={{ animationDelay: '0s' }}
              />
              <div
                className="steam-wisp absolute left-[34%] top-[20%] h-32 w-20 rounded-full bg-gradient-to-t from-transparent via-[#F5EFE6]/12 to-transparent blur-2xl"
                style={{ animationDelay: '1.6s' }}
              />
              <div
                className="steam-wisp absolute left-[23%] top-[28%] h-24 w-14 rounded-full bg-gradient-to-t from-transparent via-[#EAA422]/10 to-transparent blur-2xl"
                style={{ animationDelay: '3.1s' }}
              />
            </div>
          )}

          {/* Subtle warm ceramic rim glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121210]/45 via-transparent to-transparent"
          />
        </motion.div>

        {/* Stage Caption Bar */}
        <div className="flex w-full flex-col items-start justify-between gap-2 px-1 sm:flex-row sm:items-center">
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#B5ADA0]">
            INTERACTIVE 3D DISH · STEAMING THAI RED CURRY &amp; SALMON OMAKASE
          </span>
          <a
            href="#menu"
            className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#EAA422] transition-opacity hover:opacity-80"
          >
            <span>SCROLL TO ORBIT</span>
            <ArrowDown size={14} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}
