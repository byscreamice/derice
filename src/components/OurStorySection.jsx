import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

export default function OurStorySection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Secondary scroll-linked 3D rotation & vertical parallax on the Thai iced tea glass
  const rotateY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-10, 10])
  const translateY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [28, -28])

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="w-full border-y-4 border-white bg-[#F4F2EE] px-6 py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-12 lg:flex-row lg:gap-18">
        {/* Left: Scroll-linked 3D Thai Iced Tea Render */}
        <div
          className="flex w-full max-w-[540px] shrink-0 flex-col gap-4"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={{
              rotateY,
              y: translateY,
              transformStyle: 'preserve-3d',
            }}
            className="aspect-[27/32] w-full overflow-hidden rounded-[4px] border border-[#D8D2C7] bg-[#141311] shadow-[0_24px_60px_rgba(0,0,0,0.18)] will-change-transform"
          >
            <img
              src="./images/story-thai-tea.jpg"
              alt="Tall crystal glass of iced Thai tea with swirling condensed milk layers and glistening ice cubes"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.15em]">
            <span className="font-semibold text-[#484D56]">
              SCROLL-LINKED 3D RENDER · ICED THAI TEA
            </span>
            <span className="font-medium text-[#1B75BC]">
              SWIRLING CONDENSED MILK
            </span>
          </div>
        </div>

        {/* Right: Editorial Story Copy */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-1 flex-col gap-7"
        >
          <div className="flex flex-col gap-3.5">
            <span className="text-[12px] font-semibold tracking-[0.24em] text-[#1B75BC]">
              EST. JOHNSTON, IOWA
            </span>
            <h2 className="font-display text-[48px] leading-[1] font-medium tracking-[-0.01em] text-black sm:text-[64px]">
              OUR STORY
            </h2>
            <svg width="84" height="12" viewBox="0 0 84 12" fill="none" aria-hidden="true">
              <path
                d="M1 6C7 1 13 1 19 6C25 11 31 11 37 6C43 1 49 1 55 6C61 11 67 11 73 6C76 3.5 79 2.5 83 4"
                stroke="#FF6614"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="text-[17px] leading-[30px] text-[#2F2E2E]">
            Step into our buzzy dining room where warm, friendly service meets the
            vibrant craft of both Thai and Japanese kitchens. Every dish begins with
            fresh ingredients, aromatic herbs, and hand-selected fish prepared daily
            by our experienced chefs.
          </p>

          <p className="text-[17px] leading-[30px] text-[#2F2E2E]">
            From steaming curries and wok-kissed noodles to delicate sushi rolls,
            pair your meal with our curated beverage selection — including bold,
            strong Thai coffee and signature sweet iced Thai tea layered with
            condensed milk.
          </p>

          {/* Highlights Row */}
          <div className="grid grid-cols-1 gap-6 border-y border-[#DDD6CB] py-5 sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <span className="font-display text-[28px] font-semibold leading-[32px] text-[#1B75BC]">
                Fresh Daily
              </span>
              <span className="text-[12px] font-medium text-[#484D56]">
                Thai &amp; Japanese ingredients
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[28px] font-semibold leading-[32px] text-[#1B75BC]">
                Master Chefs
              </span>
              <span className="text-[12px] font-medium text-[#484D56]">
                Wok &amp; sushi bar craft
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[28px] font-semibold leading-[32px] text-[#1B75BC]">
                Thai Coffee &amp; Tea
              </span>
              <span className="text-[12px] font-medium text-[#484D56]">
                Strong brewed signatures
              </span>
            </div>
          </div>

          <div className="pt-1">
            <motion.a
              href="#menu"
              whileHover={shouldReduceMotion ? undefined : { y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[2px] bg-[#EAA422] px-9 text-[13px] font-semibold tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#d69319]"
            >
              <span>See Menu</span>
              <ArrowRight size={15} strokeWidth={1.6} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
