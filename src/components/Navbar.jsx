import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

const LINKS = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: TOAST_MENU_URL, external: true },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Hours', href: '#hours' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white border-b-2 border-[#1B75BC] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_18px_rgba(0,0,0,0.1)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1360px] items-center justify-between px-6 lg:px-12">
        <a
          href="#home"
          className="flex shrink-0 items-center transition-opacity hover:opacity-90"
          aria-label="De Rice Thai & Japanese Cuisine"
        >
          <img
            src="./images/derice/logo.png"
            alt="De Rice Thai & Japanese Cuisine"
            className="h-[64px] w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="font-display text-[15px] font-medium uppercase tracking-[0.09em] text-[#1A1A1A] transition-colors hover:text-[#1B75BC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:+1-515-635-0682"
            className="hidden lg:inline-block text-[13px] font-semibold tracking-[0.05em] text-[#484D56] hover:text-[#1B75BC]"
          >
            515-635-0682
          </a>
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center justify-center rounded-[2px] bg-[#1B75BC] px-5 font-display text-[14px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#15629E]"
          >
            Online Order
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex md:hidden h-10 w-10 items-center justify-center rounded-[2px] border border-[#D5DCE2] text-black cursor-pointer"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E5E7EB] bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => setOpen(false)}
                className="py-2.5 font-display text-[16px] font-medium uppercase tracking-[0.08em] text-[#1A1A1A] hover:text-[#1B75BC]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex h-11 items-center justify-center rounded-[2px] bg-[#1B75BC] font-display text-[14px] font-medium uppercase tracking-[0.12em] text-white"
            >
              Online Order
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
