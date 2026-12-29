import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export default function OurStoryAndRenders({ reducedMotion }) {
  const teaRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: teaRef,
    offset: ['start end', 'end start'],
  })

  const teaRotateY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-8, 8])
  const teaY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [20, -20])

  return (
    <section
      id="our-story"
      ref={teaRef}
      className="w-full bg-[#F4F2EE] px-6 py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Nano Banana 3 3D Thai Iced Tea Render */}
        <div
          className="mx-auto w-full max-w-[460px]"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={{ rotateY: teaRotateY, y: teaY }}
            className="aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[#141311] shadow-[0_24px_60px_rgba(0,0,0,0.22)] will-change-transform"
          >
            <img
              src="./images/renders/thai-tea-3d.jpg"
              alt="Tall crystal glass of Thai iced tea with swirling condensed milk and ice cubes"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right: Exact Original dericeiowa.com Our Story Copy */}
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-display text-[48px] leading-[1] font-semibold uppercase tracking-[0.04em] text-black sm:text-[56px]">
              OUR STORY
            </h2>
            <svg width="76" height="14" viewBox="47.499 83.002 105.003 33.999" fill="none" aria-hidden="true" className="mt-3">
              <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#EAA422" strokeWidth="4" strokeLinecap="round" />
              <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#EAA422" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>

          <div className="flex flex-col gap-4 text-[16px] leading-[28px] text-[#2F2E2E]">
            <p>
              Our beautiful restaurant has been specially designed for those who
              want to enjoy delicious Thai and Japanese dishes, with a buzzy vibe.
              Our services are friendly and top notch.
            </p>
            <p>
              Besides, our food is made with only the freshest and best quality Thai
              and Japanese ingredients, which add some extra aroma to the
              satisfaction of all our guests.
            </p>
            <p>
              All of our food is prepared by experienced chefs who are experts in
              cooking the tastiest Thai and Japanese dishes. We equally serve our
              guests with different types of drinks, including refreshing, warm, and
              exotic beverages to suit their needs. Our drink options also include
              strong Thai coffee and delicious Thai tea.
            </p>
          </div>

          <div className="pt-2">
            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[48px] items-center justify-center rounded-[2px] bg-[#EAA422] px-9 font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#d69319]"
            >
              See Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
