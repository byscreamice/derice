import { useState, useEffect } from 'react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

/**
 * Computes De Rice's live Open / Closed status in America/Chicago (Central Time):
 * Mon–Thu: 11:00–14:00 & 17:00–21:00
 * Fri:     11:00–14:00 & 17:00–22:00
 * Sat:     12:00–22:00
 * Sun:     12:00–21:00
 */
function getDeRiceOpenStatus() {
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
    if (day === 'Mon' || day === 'Tue' || day === 'Wed' || day === 'Thu') {
      open = (mins >= 660 && mins < 840) || (mins >= 1020 && mins < 1260)
    } else if (day === 'Fri') {
      open = (mins >= 660 && mins < 840) || (mins >= 1020 && mins < 1320)
    } else if (day === 'Sat') {
      open = mins >= 720 && mins < 1320
    } else if (day === 'Sun') {
      open = mins >= 720 && mins < 1260
    }
    return { open, label: open ? 'Open now' : 'Closed' }
  } catch {
    return null
  }
}

export default function Navbar() {
  const [compact, setCompact] = useState(false)
  const [status, setStatus] = useState(getDeRiceOpenStatus)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 120)
    window.addEventListener('scroll', onScroll, { passive: true })
    const timer = setInterval(() => setStatus(getDeRiceOpenStatus()), 60_000)
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearInterval(timer)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 border-b transition-all duration-300 ${
        compact
          ? 'h-16 border-[#2C2A25] bg-[#121210] shadow-[0_6px_20px_rgba(0,0,0,0.45)]'
          : 'h-20 border-[#24231F] bg-[#121210]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between px-6 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
          aria-label="De Rice Thai & Japanese Cuisine"
        >
          <img
            src="./images/derice/hero-emblem.png"
            alt=""
            aria-hidden="true"
            className={`object-contain transition-all duration-300 ${compact ? 'h-8 w-8' : 'h-9 w-9'}`}
          />
          <span className="font-display text-[20px] font-semibold uppercase tracking-[0.06em] text-white">
            DE RICE
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          <a
            href="#story"
            className="font-display text-[14px] font-medium uppercase tracking-[0.1em] text-[#D1D5DB] transition-colors hover:text-[#EAA422]"
          >
            Our Story
          </a>
          <a
            href="#menu-preview"
            className="font-display text-[14px] font-medium uppercase tracking-[0.1em] text-[#D1D5DB] transition-colors hover:text-[#EAA422]"
          >
            Menu
          </a>
          <a
            href="#showcase"
            className="font-display text-[14px] font-medium uppercase tracking-[0.1em] text-[#D1D5DB] transition-colors hover:text-[#EAA422]"
          >
            Gallery
          </a>
          <a
            href="#visit"
            className="font-display text-[14px] font-medium uppercase tracking-[0.1em] text-[#D1D5DB] transition-colors hover:text-[#EAA422]"
          >
            Hours
          </a>
        </nav>

        <div className="flex items-center gap-3.5">
          {compact && status && (
            <span
              className={`hidden sm:inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.04em] ${
                status.open
                  ? 'border-[#2E7D32] bg-[#142617] text-[#C8E6C9]'
                  : 'border-[#3A3832] bg-[#1E1D1A] text-[#D1D5DB]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status.open ? 'bg-[#4ADE80]' : 'bg-[#9CA3AF]'
                }`}
              />
              {status.label}
            </span>
          )}

          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center rounded-full bg-[#1B75BC] font-display font-semibold uppercase tracking-[0.1em] text-white transition-all duration-200 hover:bg-[#15629E] ${
              compact ? 'h-9 px-4 text-[13px]' : 'h-10 px-5 text-[14px]'
            }`}
          >
            Order Online
          </a>
        </div>
      </div>
    </header>
  )
}
