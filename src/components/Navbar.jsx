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
          ? 'border-b-2 border-[#1B75BC] bg-white/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)]'
          : 'border-b-2 border-[#1B75BC] bg-white'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 lg:px-12">
        <a
          href="#top"
          className="flex items-center transition-opacity hover:opacity-85"
          aria-label="De Rice Thai & Japanese Cuisine"
        >
          <img
            src="./images/derice/logo.png"
            alt="De Rice"
            className="h-[60px] w-auto object-contain"
          />
        </a>

        <nav
          className="hidden md:flex items-center gap-9"
          aria-label="Primary navigation"
        >
          <a
            href="#walkthrough"
            className="text-[13px] font-medium text-[#1A1A1A] transition-colors hover:text-[#1B75BC]"
          >
            Our Story
          </a>
          <a
            href="#showcase"
            className="text-[13px] font-medium text-[#1A1A1A] transition-colors hover:text-[#1B75BC]"
          >
            Gallery
          </a>
          <a
            href="#visit"
            className="text-[13px] font-medium text-[#1A1A1A] transition-colors hover:text-[#1B75BC]"
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="tel:+1-515-635-0682"
            className="font-mono-label hidden sm:inline-block text-[12px] text-[#484D56] transition-colors hover:text-[#1B75BC]"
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
