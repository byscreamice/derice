import { useRef, useState } from 'react'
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
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(field, value) {
  const trimmed = value.trim()
  if (field === 'name') {
    return trimmed ? '' : 'Enter your name.'
  }
  if (field === 'email') {
    if (!trimmed) return 'Enter your email address.'
    return EMAIL_RE.test(trimmed) ? '' : 'Enter a valid email address.'
  }
  if (field === 'message') {
    return trimmed ? '' : 'Enter a message before sending.'
  }
  return ''
}

export default function VisitSection({ reducedMotion }) {
  const status = getDeRiceOpenStatus()
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })
  const [summaryVisible, setSummaryVisible] = useState(false)
  const [sent, setSent] = useState(false)

  const errorSummaryRef = useRef(null)
  const successRef = useRef(null)

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  const handleBlur = (field) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    }
    setErrors(nextErrors)

    const hasError = Object.values(nextErrors).some(Boolean)
    if (hasError) {
      setSummaryVisible(true)
      requestAnimationFrame(() => errorSummaryRef.current?.focus())
      return
    }

    setSummaryVisible(false)
    setSent(true)
    setValues({ name: '', email: '', message: '' })
    setErrors({ name: '', email: '', message: '' })
    requestAnimationFrame(() => successRef.current?.focus())
  }

  const errorEntries = [
    errors.name && { id: 'contact-name', message: errors.name },
    errors.email && { id: 'contact-email', message: errors.email },
    errors.message && { id: 'contact-message', message: errors.message },
  ].filter(Boolean)

  return (
    <section
      id="visit"
      className="relative z-10 w-full border-t border-[#2C2923] bg-[#121210] py-20 lg:py-28"
    >
      <div className="site-container grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* Left: Opening Hours & Contact Facts */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="lg:col-span-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
              Opening Hours
            </h2>
            {status && (
              <span
                className={`rounded-[4px] border px-2.5 py-1 text-[12px] font-medium ${
                  status.open
                    ? 'border-[#2F5D34] bg-[#162619] text-[#A8DFB0]'
                    : 'border-[#3E3A32] bg-[#181714] text-[#C8C2B8]'
                }`}
              >
                {status.label} (CT)
              </span>
            )}
          </div>

          <div className="mt-8 border-t border-[#2C2923]">
            {HOURS.map((row) => {
              const isToday = status && row.match.includes(status.day)
              return (
                <div
                  key={row.days}
                  className={`flex flex-col justify-between gap-1 border-b border-[#2C2923] py-4 sm:flex-row sm:items-baseline ${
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
              <h3 className="text-[12px] text-[#9E988E]">Address</h3>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[#F5F3EF]">
                8460 Birchwood Ct, Suite #100
                <br />
                Johnston, Iowa 50131
              </p>
            </div>
            <div>
              <h3 className="text-[12px] text-[#9E988E]">Contact</h3>
              <div className="mt-1.5 flex flex-col gap-1 text-[15px]">
                <a
                  href="tel:+1-515-635-0682"
                  className="w-fit text-[#92BADC] tabular-nums transition-colors hover:text-[#F5F3EF]"
                >
                  515-635-0682
                </a>
                <a
                  href="mailto:dericejohnston@gmail.com"
                  className="w-fit text-[#C8C2B8] transition-colors hover:text-[#F5F3EF]"
                >
                  dericejohnston@gmail.com
                </a>
              </div>
            </div>
          </div>

          <a
            href="tel:+1-515-635-0682"
            className="mt-8 inline-flex h-11 items-center rounded-[4px] bg-[#1B75BC] px-6 font-display text-[14px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E]"
          >
            Call 515-635-0682
          </a>
        </motion.div>

        {/* Right: Contact & Feedback Form */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          className="lg:col-span-6 lg:border-l lg:border-[#2C2923] lg:pl-12"
        >
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.05] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
            Tell us your experience
          </h2>
          <p className="mt-2.5 max-w-[48ch] text-[15px] leading-[1.6] text-[#C8C2B8]">
            Questions about dietary options, large carryout orders, or feedback from your
            last visit? Leave a note below.
          </p>

          {sent ? (
            <div
              ref={successRef}
              role="status"
              tabIndex={-1}
              className="mt-8 rounded-[4px] border border-[#2F5D34] bg-[#162619] p-6 text-[#C8E6C9]"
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
              {summaryVisible && errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="form-error-heading"
                  className="rounded-[4px] border border-[#7D3A30] bg-[#261614] p-4 text-[14px] text-[#F5C5BC]"
                >
                  <h3 id="form-error-heading" className="font-medium text-[#F5F3EF]">
                    Please fix the following before sending:
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {errorEntries.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="underline underline-offset-2 hover:text-white"
                        >
                          {item.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#C8C2B8]">
                  Name (required)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-1.5 h-11 w-full rounded-[4px] border border-[#3E3A32] bg-[#181714] px-3.5 text-[15px] text-[#F5F3EF] placeholder:text-[#9E988E] transition-colors focus:border-[#EAA422]"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-[13px] text-[#F5A89A]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#C8C2B8]">
                  Email (required)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-[4px] border border-[#3E3A32] bg-[#181714] px-3.5 text-[15px] text-[#F5F3EF] placeholder:text-[#9E988E] transition-colors focus:border-[#EAA422]"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-[13px] text-[#F5A89A]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#C8C2B8]">
                  Message (required)
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share your feedback or question..."
                  className="mt-1.5 w-full resize-y rounded-[4px] border border-[#3E3A32] bg-[#181714] px-3.5 py-2.5 text-[15px] text-[#F5F3EF] placeholder:text-[#9E988E] transition-colors focus:border-[#EAA422]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-[13px] text-[#F5A89A]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-11 items-center rounded-[4px] bg-[#1B75BC] px-8 font-display text-[14px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E] cursor-pointer"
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
