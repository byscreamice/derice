import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!formData.message.trim() && !formData.name.trim()) return
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="w-full bg-[#1B75BC] px-6 py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-12 lg:flex-row lg:gap-18">
        {/* Left: Contact Information */}
        <div className="flex w-full flex-col gap-7 lg:w-[480px] lg:shrink-0">
          <div className="flex flex-col gap-3.5">
            <span className="text-[12px] font-semibold tracking-[0.24em] text-[#EAA422]">
              GET IN TOUCH
            </span>
            <h2 className="font-display text-[52px] leading-[1.03] font-medium tracking-[-0.01em] text-white sm:text-[60px]">
              Contact Us
            </h2>
            <svg width="84" height="12" viewBox="0 0 84 12" fill="none" aria-hidden="true">
              <path
                d="M1 6C7 1 13 1 19 6C25 11 31 11 37 6C43 1 49 1 55 6C61 11 67 11 73 6C76 3.5 79 2.5 83 4"
                stroke="#EAA422"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col gap-6 pt-2">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D6E8F7]">
                ADDRESS
              </span>
              <span className="text-[18px] font-medium leading-[28px] text-white">
                8460 Birchwood Ct, Suie#100, Johnston, Iowa 50131
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D6E8F7]">
                PHONE
              </span>
              <a
                href="tel:515-635-0682"
                className="w-fit text-[18px] font-medium leading-[28px] text-white transition-colors hover:text-[#F9D371]"
              >
                515-635-0682
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D6E8F7]">
                EMAIL
              </span>
              <a
                href="mailto:dericejohnston@gmail.com"
                className="w-fit text-[18px] font-medium leading-[28px] text-white transition-colors hover:text-[#F9D371]"
              >
                dericejohnston@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Right: Interactive Feedback Form */}
        <div
          id="feedback"
          className="flex w-full flex-1 flex-col gap-6 rounded-[4px] border border-[#4A95D1] bg-[#15629E] p-7 sm:p-11"
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-[36px] leading-[40px] font-medium text-white">
              Tell us your experience!
            </h3>
            <p className="text-[14px] leading-[22px] text-[#D6E8F7]">
              We love hearing from our guests — share feedback, catering inquiries,
              or special requests.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => {
                  setSubmitted(false)
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }}
                placeholder="Your Name"
                aria-label="Your Name"
                className="h-12 w-full rounded-[2px] border border-white bg-white px-4 text-[14px] text-[#1C3766] placeholder:text-[#484D56] focus:outline-2 focus:outline-[#EAA422]"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => {
                  setSubmitted(false)
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }}
                placeholder="Email Address"
                aria-label="Email Address"
                className="h-12 w-full rounded-[2px] border border-white bg-white px-4 text-[14px] text-[#1C3766] placeholder:text-[#484D56] focus:outline-2 focus:outline-[#EAA422]"
              />
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={(e) => {
                setSubmitted(false)
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }}
              placeholder="Tell us about your visit, favorite dish, or question..."
              aria-label="Your message"
              rows={4}
              className="w-full resize-y rounded-[2px] border border-white bg-white p-4 text-[14px] text-[#1C3766] placeholder:text-[#484D56] focus:outline-2 focus:outline-[#EAA422]"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <motion.button
                type="submit"
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="flex h-12 items-center justify-center rounded-[2px] bg-[#484D56] px-10 text-[13px] font-semibold tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#3a3e46] cursor-pointer"
              >
                Send
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    role="status"
                    className="flex h-10 items-center gap-2.5 rounded-[2px] border border-[#EAA422] bg-[#124D7D] px-4 text-[13px] font-medium text-white"
                  >
                    <Check size={16} className="text-[#EAA422]" />
                    <span>Success! Message received.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
