import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { TOAST_MENU_URL } from '../data/toastMenu.js'

const NAV_LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#menu-preview', label: 'Menu' },
  { href: '#showcase', label: 'Gallery' },
  { href: '#visit', label: 'Hours & Contact' },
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
  const [status, setStatus] = useState(getDeRiceOpenStatus)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    const timer = setInterval(() => setStatus(getDeRiceOpenStatus()), 60_000)
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearInterval(timer)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 border-b transition-colors duration-200 ${
        compact || mobileOpen
          ? 'border-[#2D2A24] bg-[#121210]'
          : 'border-white/10 bg-[#121210]/95'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1380px] items-center justify-between px-6 transition-all duration-200 lg:px-12 ${
          compact ? 'h-16' : 'h-20'
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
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
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#C8C2B8] transition-colors hover:text-[#F5F3EF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {compact && status && (
            <span
              className={`hidden items-center rounded-sm border px-2.5 py-1 text-[12px] font-medium sm:inline-flex ${
                status.open
                  ? 'border-[#2F5D34] bg-[#162619] text-[#A8DFB0]'
                  : 'border-[#3A352E] bg-[#1C1A17] text-[#C8C2B8]'
              }`}
            >
              {status.label}
            </span>
          )}

          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center rounded-sm bg-[#1B75BC] font-display font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#15629E] ${
              compact ? 'h-9 px-4 text-[13px]' : 'h-10 px-5 text-[14px]'
            }`}
          >
            Order Online
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#2D2A24] text-[#F5F3EF] transition-colors hover:border-[#EAA422] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#2D2A24] bg-[#121210] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#22201B] py-3.5 text-[15px] font-medium text-[#F5F3EF] transition-colors hover:text-[#EAA422] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+1-515-635-0682"
              className="mt-3 text-[14px] font-medium text-[#92BADC]"
            >
              Call 515-635-0682
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
