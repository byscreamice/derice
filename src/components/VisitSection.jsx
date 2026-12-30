import { useState } from 'react'
import { motion } from 'framer-motion'
import { getDeRiceOpenStatus } from './Navbar.jsx'

const HOURS = [
  {
    days: 'Monday – Thursday',
    match: ['Mon', 'Tue', 'Wed', 'Thu'],
    time: 'Lunch 11 AM – 2 PM  |  Dinner 5 PM – 9 PM',
  },
  {
    days: 'Friday',
    match: ['Fri'],
    time: 'Lunch 11 AM – 2 PM  |  Dinner 5 PM – 10 PM',
  },
  {
    days: 'Saturday',
    match: ['Sat'],
    time: '12 PM – 10 PM',
  },
  {
    days: 'Sunday',
    match: ['Sun'],
    time: '12 PM – 9 PM',
  },
]

const EASE = [0.22, 1, 0.36, 1]

export default function VisitSection({ reducedMotion }) {
  const status = getDeRiceOpenStatus()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Fill in your name, email, and message before sending.')
      return
    }
    setError('')
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section
      id="visit"
      className="relative z-10 w-full border-t border-[#2D2A24] bg-[#181714] px-6 py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-16 lg:grid-cols-12">
        {/* Left: Opening Hours & Contact Facts */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="lg:col-span-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
              Opening Hours
            </h2>
            {status && (
              <span
                className={`rounded-sm border px-2.5 py-1 text-[12px] font-medium ${
                  status.open
                    ? 'border-[#2F5D34] bg-[#162619] text-[#A8DFB0]'
                    : 'border-[#3A352E] bg-[#121210] text-[#C8C2B8]'
                }`}
              >
                {status.label} (CT)
              </span>
            )}
          </div>

          <div className="mt-8 border-t border-[#2D2A24]">
            {HOURS.map((row) => {
              const isToday = status && row.match.includes(status.day)
              return (
                <div
                  key={row.days}
                  className={`flex flex-col justify-between gap-1 border-b border-[#2D2A24] py-4 sm:flex-row sm:items-baseline ${
                    isToday ? 'text-[#EAA422]' : 'text-[#F5F3EF]'
                  }`}
                >
                  <span className="font-display text-[18px] font-medium uppercase tracking-[0.03em]">
                    {row.days}
                    {isToday && (
                      <span className="ml-2 font-sans text-[12px] font-normal normal-case tracking-normal text-[#EAA422]">
                        (Today)
                      </span>
                    )}
                  </span>
                  <span className="text-[14px] text-[#C8C2B8] tabular-nums">{row.time}</span>
                </div>
              )
            })}
          </div>

          {/* Location & Direct Contact */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-[12px] text-[#9A948B]">Address</h3>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[#F5F3EF]">
                8460 Birchwood Ct, Suite #100
                <br />
                Johnston, Iowa 50131
              </p>
            </div>
            <div>
              <h3 className="text-[12px] text-[#9A948B]">Contact</h3>
              <div className="mt-1.5 flex flex-col gap-1 text-[15px]">
                <a
                  href="tel:+1-515-635-0682"
                  className="w-fit text-[#92BADC] tabular-nums hover:text-[#F5F3EF]"
                >
                  515-635-0682
                </a>
                <a
                  href="mailto:dericejohnston@gmail.com"
                  className="w-fit text-[#C8C2B8] hover:text-[#F5F3EF]"
                >
                  dericejohnston@gmail.com
                </a>
              </div>
            </div>
          </div>

          <a
            href="tel:+1-515-635-0682"
            className="mt-8 inline-flex h-11 items-center rounded-sm bg-[#1B75BC] px-6 font-display text-[14px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E]"
          >
            Call 515-635-0682
          </a>
        </motion.div>

        {/* Right: Contact & Feedback Form */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="lg:col-span-6 lg:border-l lg:border-[#2D2A24] lg:pl-14"
        >
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.05] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
            Tell us your experience
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#C8C2B8]">
            Questions about dietary options, large carryout orders, or feedback from your
            last visit? Leave a note below.
          </p>

          {sent ? (
            <div
              role="status"
              className="mt-8 rounded-sm border border-[#2F5D34] bg-[#162619] p-6 text-[#C8E6C9]"
            >
              <p className="font-display text-[20px] font-medium uppercase tracking-[0.03em]">
                Success! Message received.
              </p>
              <p className="mt-1.5 text-[14px]">
                Thank you for reaching out to De Rice.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 text-[13px] font-medium text-[#EAA422] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#C8C2B8]">
                  Name (required)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 h-11 w-full rounded-sm border border-[#3A352E] bg-[#121210] px-3.5 text-[15px] text-[#F5F3EF] placeholder:text-[#6E685F] focus:border-[#EAA422] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#C8C2B8]">
                  Email (required)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-sm border border-[#3A352E] bg-[#121210] px-3.5 text-[15px] text-[#F5F3EF] placeholder:text-[#6E685F] focus:border-[#EAA422] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#C8C2B8]">
                  Message (required)
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your feedback or question..."
                  className="mt-1.5 w-full resize-y rounded-sm border border-[#3A352E] bg-[#121210] px-3.5 py-2.5 text-[15px] text-[#F5F3EF] placeholder:text-[#6E685F] focus:border-[#EAA422] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-[#F5A89A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex h-11 items-center rounded-sm bg-[#1B75BC] px-8 font-display text-[14px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E] cursor-pointer"
              >
                Send
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
