import { useState, useEffect } from 'react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#121210]/88 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-white/8 bg-[#121210]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
          aria-label="De Rice Thai & Japanese Cuisine"
        >
          <img
            src="./images/derice/hero-emblem.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-white">
            DE RICE
          </span>
        </a>

        <nav
          className="hidden md:flex items-center gap-9"
          aria-label="Primary navigation"
        >
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-[#D1D5DB] transition-colors hover:text-white"
          >
            Menu
          </a>
          <a
            href="#showcase"
            className="text-[13px] font-medium text-[#D1D5DB] transition-colors hover:text-white"
          >
            Showcase
          </a>
          <a
            href="#visit"
            className="text-[13px] font-medium text-[#D1D5DB] transition-colors hover:text-white"
          >
            Visit
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="tel:+1-515-635-0682"
            className="font-mono-label hidden sm:inline-block text-[12px] text-[#D1D5DB] transition-colors hover:text-white"
          >
            515-635-0682
          </a>
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center justify-center rounded-full bg-[#1B75BC] px-5 text-[12px] font-semibold tracking-[0.02em] text-white transition-transform duration-200 hover:bg-[#15629E] active:scale-[0.97]"
          >
            Order Online
          </a>
        </div>
      </div>
    </header>
  )
}
