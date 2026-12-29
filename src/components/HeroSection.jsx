import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export default function HeroSection({ reducedMotion }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const rotateX = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 8])
  const y = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 32])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 0.96])

  useEffect(() => {
    // Keeps initial paint clean and instantaneous
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex w-full flex-col items-center bg-[#121210] px-6 pt-16 pb-20 lg:px-12 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center text-center">
        <p className="font-display text-[14px] font-medium uppercase tracking-[0.28em] text-[#92BADC]">
          THAI &amp; JAPANESE CUISINE
        </p>

        <h1 className="mt-3 font-display text-[clamp(3.75rem,9vw,7rem)] leading-[0.95] font-bold uppercase tracking-[0.06em] text-white">
          DE RICE
        </h1>

        <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.26em] text-white/90">
          - JOHNSTON, IOWA -
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[50px] min-w-[172px] items-center justify-center rounded-[2px] bg-[#1B75BC] px-8 font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#15629E]"
          >
            OUR MENU
          </a>
          <a
            href="tel:+1-515-635-0682"
            className="flex h-[50px] min-w-[172px] items-center justify-center gap-2 rounded-[2px] border border-white/80 bg-transparent px-8 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-white hover:text-black"
          >
            <Phone size={15} strokeWidth={1.6} />
            <span>CALL NOW!</span>
          </a>
        </div>

        {/* Nano Banana 3 Hero 3D Render with subtle scroll-linked depth */}
        <div
          className="mt-12 w-full max-w-[1120px]"
          style={{ perspective: '1400px' }}
        >
          <motion.div
            style={{ rotateX, y, scale }}
            className="aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-[#121210] shadow-[0_32px_80px_rgba(0,0,0,0.65)] will-change-transform"
          >
            <img
              src="./images/renders/curry-sushi-3d.jpg"
              alt="Steaming ceramic bowl of Thai red curry beside a slate plate of salmon nigiri and dragon roll"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
