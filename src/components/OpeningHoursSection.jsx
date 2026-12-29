import { motion, useReducedMotion } from 'framer-motion'
import { Phone } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

const SCHEDULE = [
  {
    day: 'Monday-Thursday',
    displayDay: 'MONDAY – THURSDAY',
    times: ['LUNCH: 11 AM - 2 PM', 'DINNER: 5 PM - 9 PM'],
  },
  {
    day: 'Friday',
    displayDay: 'FRIDAY',
    times: ['LUNCH: 11 AM - 2 PM', 'DINNER: 5 PM - 10 PM'],
  },
  {
    day: 'Saturday',
    displayDay: 'SATURDAY',
    times: ['12 PM - 10 PM'],
  },
  {
    day: 'Sunday',
    displayDay: 'SUNDAY',
    times: ['12 PM - 9 PM'],
  },
]

export default function OpeningHoursSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hours"
      className="w-full bg-[#484D56] px-6 py-16 lg:px-16 lg:py-20"
    >
      {/* Warm Wood Outer Frame with Cobalt Blue Top Accent */}
      <div className="mx-auto max-w-[1440px] rounded-[4px] border-t-4 border-[#1B75BC] bg-[#80440F] p-3 sm:p-[18px] shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
        <div className="flex flex-col items-start gap-12 rounded-[2px] bg-[#F4EEE6] p-8 sm:p-12 lg:flex-row lg:gap-18 lg:p-16">
          {/* Sticky Left Column */}
          <div className="flex w-full flex-col gap-5 lg:sticky lg:top-28 lg:w-[420px] lg:shrink-0">
            <span className="text-[12px] font-semibold tracking-[0.24em] text-[#1B75BC]">
              DINING SCHEDULE
            </span>
            <h2 className="font-display text-[44px] leading-[1.04] font-medium tracking-[-0.01em] text-black sm:text-[56px]">
              OPENING HOURS
            </h2>
            <svg width="84" height="12" viewBox="0 0 84 12" fill="none" aria-hidden="true">
              <path
                d="M1 6C7 1 13 1 19 6C25 11 31 11 37 6C43 1 49 1 55 6C61 11 67 11 73 6C76 3.5 79 2.5 83 4"
                stroke="#C52D27"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p className="text-[15px] leading-[26px] text-[#2F2E2E]">
              Reserve a table for dinner, stop in for weekday lunch, or call ahead
              for fresh Thai &amp; Japanese takeout in Johnston.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <motion.a
                href="tel:515-635-0682"
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[2px] bg-[#C52D27] px-8 text-[13px] font-semibold tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#ad2621]"
              >
                <Phone size={14} strokeWidth={1.6} />
                <span>Call Now!</span>
              </motion.a>
              <a
                href="tel:515-635-0682"
                className="text-[14px] font-semibold tracking-[0.06em] text-[#484D56] transition-colors hover:text-[#1B75BC]"
              >
                515-635-0682
              </a>
            </div>
          </div>

          {/* Right Schedule Cards */}
          <div className="flex w-full flex-1 flex-col">
            {SCHEDULE.map((block, idx) => (
              <motion.div
                key={block.day}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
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
                <span className="text-[13px] font-bold tracking-[0.16em] text-[#1B75BC]">
                  {block.displayDay}
                </span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  {block.times.map((time, tIdx) => (
                    <div key={time} className="flex items-center gap-5">
                      {tIdx > 0 && (
                        <span className="text-[14px] font-medium text-[#80440F]">|</span>
                      )}
                      <span className="font-display text-[24px] font-semibold leading-[32px] text-black sm:text-[26px]">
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
