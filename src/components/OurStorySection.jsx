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
        <div className="relative min-h-[380px] overflow-hidden bg-[#121210] lg:min-h-[600px]">
          <img
            src="./images/derice/story-sushi.jpg"
            alt="Assorted nigiri and gunkan maki sushi presented on black slate"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>

        {/* Right: Original Textured Paper Surface + Seigaiha Medallions + Copy */}
        <div
          className="relative flex flex-col justify-center px-8 py-16 sm:px-14 lg:px-20 lg:py-24"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.78), rgba(255,255,255,0.78)), url("./images/derice/bg-paper.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Decorative Seigaiha wave medallions from original site */}
          <img
            src="./images/derice/wave-medallion.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 h-32 w-32 opacity-20 object-contain sm:h-40 sm:w-40"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative z-10 flex max-w-[540px] flex-col gap-6"
          >
            <div>
              <h2 className="font-display text-[48px] leading-[1.04] font-medium tracking-[0.02em] text-black sm:text-[58px]">
                OUR STORY
              </h2>
              <svg
                width="84"
                height="16"
                viewBox="47.499 83.002 105.003 33.999"
                fill="#DF9328"
                aria-hidden="true"
                className="mt-2"
              >
                <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#DF9328" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#DF9328" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex flex-col gap-4 text-[16px] leading-[28px] text-[#2F2E2E]">
              <p>
                Our beautiful restaurant has been specially designed for those who
                want to enjoy delicious Thai and Japanese dishes, with a buzzy
                vibe. Our services are friendly and top notch.
              </p>
              <p>
                Besides, our food is made with only the freshest and best quality
                Thai and Japanese ingredients, which add some extra aroma to the
                satisfaction of all our guests.
              </p>
              <p>
                All of our food is prepared by experienced chefs who are experts in
                cooking the tastiest Thai and Japanese dishes. We equally serve our
                guests with different types of drinks, including refreshing, warm,
                and exotic beverages to suit their needs. Our drink options also
                include strong Thai coffee and delicious Thai tea.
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
                className="inline-flex h-[48px] items-center justify-center rounded-[2px] bg-[#EAA422] px-9 text-[13px] font-semibold tracking-[0.1em] text-white transition-colors duration-200 hover:bg-[#d69319]"
              >
                See Menu
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Original torn-paper seam */}
      <img
        src="./images/derice/torn-divider.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none block h-[32px] w-full bg-[#F4F2EE] object-cover object-bottom sm:h-[40px]"
      />
    </section>
  )
}
