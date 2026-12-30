import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TOAST_MENU_URL } from '../data/toastMenu.js'
import { getDeRiceOpenStatus } from './Navbar.jsx'

const EASE = [0.22, 1, 0.36, 1]

export default function HeroSection({ reducedMotion }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 48])
  const status = getDeRiceOpenStatus()

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[88vh] w-full flex-col justify-end overflow-hidden bg-[#121210] pt-20"
    >
      {/* Full-bleed authentic Thai Red Curry photograph */}
      <motion.div
        style={{ y: imageY }}
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="./images/derice/hero-sushi.jpg"
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-center"
        />
        {/* Crisp directional scrim keeps headline crisp while letting the food glow on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(18,18,16,0.94) 0%, rgba(18,18,16,0.78) 42%, rgba(18,18,16,0.28) 76%, rgba(18,18,16,0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(18,18,16,1) 0%, rgba(18,18,16,0.4) 24%, rgba(18,18,16,0) 50%)',
          }}
        />
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 items-center px-6 py-20 lg:px-12 lg:py-28">
        <div className="max-w-[600px]">
          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-display text-[clamp(4rem,9vw,7.5rem)] leading-[0.88] font-bold uppercase tracking-[0.02em] text-[#F5F3EF]"
          >
            De Rice
          </motion.h1>

          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="mt-4 font-display text-[clamp(1.25rem,2.4vw,1.85rem)] font-medium uppercase tracking-[0.12em] text-[#EAA422]"
          >
            Thai &amp; Japanese Cuisine
          </motion.p>

          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="mt-6 max-w-[460px] text-[16px] leading-[1.68] text-[#DDD8CF]"
          >
            Fresh Thai curries, wok-fired noodles, and hand-pressed sushi prepared to
            order in Johnston, Iowa. Stop in for lunch, dinner, or strong brewed Thai
            coffee.
          </motion.p>

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[50px] items-center gap-2 rounded-sm bg-[#1B75BC] px-7 font-display text-[15px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E]"
            >
              <span>Order Online</span>
              <ArrowUpRight size={17} strokeWidth={2} />
            </a>

            <a
              href="#menu-preview"
              className="inline-flex h-[50px] items-center rounded-sm border border-white/50 bg-[#121210]/60 px-7 text-[14px] font-medium text-[#F5F3EF] transition-colors hover:border-[#F5F3EF] hover:bg-[#F5F3EF] hover:text-[#121210]"
            >
              Explore Menu
            </a>
          </motion.div>
        </div>
      </div>

      {/* Quiet Bottom Information Strip */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#121210]/90">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-white/10 px-6 text-[14px] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-12">
          <div className="py-4 sm:pr-6">
            <span className="block text-[12px] text-[#9A948B]">
              {status ? `Today (${status.day})` : 'Lunch & Dinner'}
            </span>
            <span className="mt-0.5 block font-medium text-[#F5F3EF] tabular-nums">
              {status ? status.todayHours : 'Open Tue–Sun, Mon–Thu 11 AM–9 PM'}
            </span>
          </div>

          <div className="py-4 sm:px-6">
            <span className="block text-[12px] text-[#9A948B]">Location</span>
            <a href="#visit" className="mt-0.5 block font-medium text-[#F5F3EF] hover:text-[#EAA422]">
              8460 Birchwood Ct, Suite #100, Johnston
            </a>
          </div>

          <div className="py-4 sm:pl-6">
            <span className="block text-[12px] text-[#9A948B]">Phone</span>
            <a
              href="tel:+1-515-635-0682"
              className="mt-0.5 block font-medium text-[#92BADC] tabular-nums hover:text-[#F5F3EF]"
            >
              515-635-0682
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
