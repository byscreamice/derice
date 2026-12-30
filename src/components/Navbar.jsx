import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { TOAST_MENU_URL } from '../data/toastMenu.js'

const NAV_LINKS = [
  { href: '#story', id: 'story', label: 'Our Story' },
  { href: '#menu-preview', id: 'menu-preview', label: 'Menu' },
  { href: '#showcase', id: 'showcase', label: 'Gallery' },
  { href: '#visit', id: 'visit', label: 'Hours & Contact' },
]

/**
 * Computes De Rice's live Open / Closed status in America/Chicago (Central Time).
 */
export function getDeRiceOpenStatus() {
  try {
    const now = new Date()
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    })
    const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]))
    const day = parts.weekday
    const mins = (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10)

    let open = false
    let todayHours = '11 AM – 2 PM, 5 – 9 PM'
    if (day === 'Mon' || day === 'Tue' || day === 'Wed' || day === 'Thu') {
      open = (mins >= 660 && mins < 840) || (mins >= 1020 && mins < 1260)
      todayHours = '11 AM – 2 PM, 5 – 9 PM'
    } else if (day === 'Fri') {
      open = (mins >= 660 && mins < 840) || (mins >= 1020 && mins < 1320)
      todayHours = '11 AM – 2 PM, 5 – 10 PM'
    } else if (day === 'Sat') {
      open = mins >= 720 && mins < 1320
      todayHours = '12 PM – 10 PM'
    } else if (day === 'Sun') {
      open = mins >= 720 && mins < 1260
      todayHours = '12 PM – 9 PM'
    }
    return { open, day, todayHours, label: open ? 'Open now' : 'Closed now' }
  } catch {
    return null
  }
}

export default function Navbar() {
  const [compact, setCompact] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [status, setStatus] = useState(getDeRiceOpenStatus)
  const toggleBtnRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    const timer = setInterval(() => setStatus(getDeRiceOpenStatus()), 60_000)
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        toggleBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 border-b border-[#2C2923] bg-[#121210] transition-colors duration-200`}
    >
      <div
        className={`site-container flex items-center justify-between transition-all duration-200 ${
          compact ? 'h-16' : 'h-[72px]'
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-3 rounded-[4px] transition-opacity hover:opacity-85"
          aria-label="De Rice Thai and Japanese Cuisine home"
        >
          <img
            src="./images/derice/hero-emblem.png"
            alt=""
            aria-hidden="true"
            className={`object-contain transition-all duration-200 ${compact ? 'h-8 w-8' : 'h-9 w-9'}`}
          />
          <span className="font-display text-[21px] font-semibold uppercase tracking-[0.06em] text-[#F5F3EF]">
            De Rice
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-[14px] font-medium transition-colors ${
                  isActive ? 'text-[#EAA422]' : 'text-[#C8C2B8] hover:text-[#F5F3EF]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EAA422]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          {compact && status && (
            <span
              className={`hidden items-center rounded-[4px] border px-2.5 py-1 text-[12px] font-medium sm:inline-flex ${
                status.open
                  ? 'border-[#2F5D34] bg-[#162619] text-[#A8DFB0]'
                  : 'border-[#3E3A32] bg-[#181714] text-[#C8C2B8]'
              }`}
            >
              {status.label}
            </span>
          )}

          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center rounded-[4px] bg-[#1B75BC] font-display font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#15629E] ${
              compact ? 'h-10 px-4 text-[13px]' : 'h-11 px-5 text-[14px]'
            }`}
          >
            Order Online
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#3E3A32] text-[#F5F3EF] transition-colors hover:border-[#EAA422] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#2C2923] bg-[#121210] md:hidden"
        >
          <div className="site-container flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center border-b border-[#22201B] text-[15px] font-medium transition-colors last:border-b-0 ${
                  activeId === link.id
                    ? 'text-[#EAA422]'
                    : 'text-[#F5F3EF] hover:text-[#EAA422]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+1-515-635-0682"
              className="flex min-h-[44px] items-center text-[14px] font-medium text-[#92BADC] tabular-nums hover:text-[#F5F3EF]"
            >
              Call 515-635-0682
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
