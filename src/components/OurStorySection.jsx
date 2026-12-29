import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]
const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export default function OurStorySection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="our-story"
      className="relative w-full overflow-hidden bg-[#F4F2EE]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        {/* Left: Real De Rice Sushi Photography */}
        <div className="relative min-h-[360px] overflow-hidden bg-[#121210] lg:min-h-[560px]">
          <img
            src="./images/derice/story-sushi.jpg"
            alt="Assorted nigiri and gunkan maki sushi presented on black slate"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>

        {/* Right: Clean Textured Paper Surface + Tightened Story Copy */}
        <div
          className="relative flex flex-col justify-center px-8 py-16 sm:px-14 lg:px-20 lg:py-24"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.82), rgba(255,255,255,0.82)), url("./images/derice/bg-paper.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <img
            src="./images/derice/wave-medallion.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 h-28 w-28 opacity-15 object-contain sm:h-36 sm:w-36"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative z-10 flex max-w-[520px] flex-col gap-6"
          >
            <div>
              <h2 className="font-display text-[48px] leading-[1] font-semibold uppercase tracking-[0.04em] text-black sm:text-[56px]">
                Our Story
              </h2>
              <svg
                width="76"
                height="14"
                viewBox="47.499 83.002 105.003 33.999"
                fill="none"
                aria-hidden="true"
                className="mt-3"
              >
                <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#DF9328" strokeWidth="4" strokeLinecap="round" />
                <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#DF9328" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex flex-col gap-4 text-[17px] leading-[29px] text-[#2F2E2E]">
              <p>
                Fresh, authentic Thai and Japanese dishes prepared to order in
                Johnston. Stop in for handcrafted sushi, aromatic curries, and
                strong Thai coffee in a relaxed, lively setting.
              </p>
              <p>
                Our chefs cook daily with fresh herbs, hand-selected seafood, and
                house-made sauces — paired with warm, attentive service every time
                you visit.
              </p>
            </div>

            <div className="pt-2">
              <motion.a
                href={TOAST_MENU_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="inline-flex h-[48px] items-center justify-center rounded-[2px] bg-[#EAA422] px-9 font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#d69319]"
              >
                See Menu
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
