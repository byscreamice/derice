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
          ? 'border-b border-white/10 bg-[#0B0C0E]/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 text-[#F5F5F7] transition-opacity hover:opacity-85"
        >
          <span className="h-2 w-2 rounded-full bg-[#FF6B35]" aria-hidden="true" />
          <span className="font-display text-[19px] font-bold tracking-[-0.02em]">
            DE RICE
          </span>
        </a>

        <nav
          className="hidden md:flex items-center gap-9"
          aria-label="Primary navigation"
        >
          <a
            href="#walkthrough"
            className="text-[13px] font-medium text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
          >
            Craft
          </a>
          <a
            href="#showcase"
            className="text-[13px] font-medium text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
          >
            Showcase
          </a>
          <a
            href="#visit"
            className="text-[13px] font-medium text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
          >
            Visit
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="tel:+1-515-635-0682"
            className="font-mono-label hidden sm:inline-block text-[12px] text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
          >
            515-635-0682
          </a>
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center justify-center rounded-full bg-[#FF6B35] px-5 text-[12px] font-semibold tracking-[0.02em] text-[#0B0C0E] transition-transform duration-200 hover:bg-[#ff7e4d] active:scale-[0.97]"
          >
            Order Online
          </a>
        </div>
      </div>
    </header>
  )
}
