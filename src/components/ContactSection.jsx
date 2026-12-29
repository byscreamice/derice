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
    if (!formData.name.trim() || !formData.email.trim()) return
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="w-full">
      {/* Upper Cobalt Blue Band with real Seigaiha Wave Pattern */}
      <div
        className="w-full px-6 py-20 lg:px-16 lg:py-24"
        style={{
          backgroundImage:
            'linear-gradient(rgba(27,117,188,0.86), rgba(27,117,188,0.86)), url("./images/derice/bg-seigaiha.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-12 lg:flex-row lg:gap-18">
          {/* Left: Contact Information */}
          <div className="flex w-full flex-col gap-6 lg:w-[460px] lg:shrink-0">
            <div>
              <h2 className="font-display text-[52px] leading-[1.04] font-medium text-white sm:text-[60px]">
                Contact Us
              </h2>
              <svg width="84" height="16" viewBox="47.499 83.002 105.003 33.999" fill="none" aria-hidden="true" className="mt-2">
                <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#EAA422" strokeWidth="4" strokeLinecap="round" />
                <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#EAA422" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex flex-col gap-5 pt-2 text-[17px] leading-[28px] text-white">
              <p>8460 Birchwood Ct, Suie#100, Johnston, Iowa 50131</p>
              <p>
                Tel:{' '}
                <a
                  href="tel:+1-515-635-0682"
                  className="font-medium underline-offset-4 hover:underline"
                >
                  515-635-0682
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:dericejohnston@gmail.com"
                  className="font-medium underline-offset-4 hover:underline"
                >
                  dericejohnston@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Right: Clean Feedback Form */}
          <div id="feedback" className="flex w-full flex-1 flex-col gap-5">
            <h3 className="font-display text-[36px] leading-[40px] font-medium text-white">
              Tell us your experience!
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    setSubmitted(false)
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }}
                  placeholder="Name *"
                  aria-label="Name"
                  className="h-12 w-full rounded-[2px] border border-white bg-white px-4 text-[14px] text-[#1C3766] placeholder:text-[#484D56] focus:outline-2 focus:outline-[#EAA422]"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => {
                    setSubmitted(false)
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }}
                  placeholder="Email *"
                  aria-label="Email"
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
                placeholder="Message"
                aria-label="Message"
                rows={4}
                className="w-full resize-y rounded-[2px] border border-white bg-white p-4 text-[14px] text-[#1C3766] placeholder:text-[#484D56] focus:outline-2 focus:outline-[#EAA422]"
              />

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <motion.button
                  type="submit"
                  whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE }}
                  className="flex h-12 items-center justify-center rounded-[2px] bg-[#484D56] px-10 text-[13px] font-semibold tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#383c44] cursor-pointer"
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
                      className="flex h-10 items-center gap-2 rounded-[2px] border border-[#EAA422] bg-[#124D7D] px-4 text-[13px] font-medium text-white"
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
      </div>

      {/* Lower Embedded Google Map */}
      <div className="h-[340px] w-full bg-[#E5E7EB]">
        <iframe
          title="De Rice Location Map"
          src="https://maps.google.com/maps?q=8460+Birchwood+Ct,+Johnston,+IA+50131&t=&z=15&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
    </section>
  )
}
