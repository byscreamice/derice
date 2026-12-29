import { motion, useReducedMotion } from 'framer-motion'
import { Phone } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

const SCHEDULE = [
  {
    day: 'Monday–Thursday',
    times: ['Lunch: 11 AM – 2 PM', 'Dinner: 5 PM – 9 PM'],
  },
  {
    day: 'Friday',
    times: ['Lunch: 11 AM – 2 PM', 'Dinner: 5 PM – 10 PM'],
  },
  {
    day: 'Saturday',
    times: ['12 PM – 10 PM'],
  },
  {
    day: 'Sunday',
    times: ['12 PM – 9 PM'],
  },
]

export default function OpeningHoursSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hours"
      className="relative w-full px-6 py-20 lg:px-16 lg:py-24"
      style={{
        backgroundImage:
          'linear-gradient(rgba(72,77,86,0.72), rgba(72,77,86,0.72)), url("./images/derice/bg-stone.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        className="mx-auto max-w-[1280px] rounded-[2px] border-t-4 border-[#1B75BC] p-3.5 sm:p-5 shadow-[0_24px_64px_rgba(0,0,0,0.35)]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(128,68,15,0.58), rgba(128,68,15,0.58)), url("./images/derice/bg-wood.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex flex-col items-start gap-12 rounded-[2px] bg-[#F4EEE6]/95 p-8 sm:p-12 lg:flex-row lg:gap-16 lg:p-16">
          {/* Left Sticky Column */}
          <div className="flex w-full flex-col gap-5 lg:sticky lg:top-28 lg:w-[380px] lg:shrink-0">
            <h2 className="font-display text-[48px] leading-[1] font-semibold uppercase tracking-[0.04em] text-black sm:text-[56px]">
              Opening Hours
            </h2>
            <svg width="76" height="14" viewBox="47.499 83.002 105.003 33.999" fill="none" aria-hidden="true">
              <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#C52D27" strokeWidth="4" strokeLinecap="round" />
              <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#C52D27" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <motion.a
                href="tel:+1-515-635-0682"
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-[2px] bg-[#C52D27] px-8 font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#ad2621]"
              >
                <Phone size={15} strokeWidth={1.6} />
                <span>Call Now!</span>
              </motion.a>
              <a
                href="tel:+1-515-635-0682"
                className="text-[14px] font-semibold tracking-[0.06em] text-[#484D56] transition-colors hover:text-[#1B75BC]"
              >
                515-635-0682
              </a>
            </div>
          </div>

          {/* Right Schedule Rows */}
          <div className="flex w-full flex-1 flex-col">
            {SCHEDULE.map((block, idx) => (
              <motion.div
                key={block.day}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: EASE,
                }}
                className={`flex flex-col gap-2 border-t border-[#D5CBBF] py-6 ${
                  idx === SCHEDULE.length - 1 ? 'border-b' : ''
                }`}
              >
                <span className="font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-[#1B75BC]">
                  {block.day}
                </span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  {block.times.map((time, tIdx) => (
                    <div key={time} className="flex items-center gap-5">
                      {tIdx > 0 && (
                        <span className="text-[14px] font-medium text-[#80440F]">|</span>
                      )}
                      <span className="font-display text-[24px] font-medium uppercase tracking-[0.03em] text-black sm:text-[28px]">
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
