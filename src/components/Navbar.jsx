import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: TOAST_MENU_URL, external: true },
  { label: 'Online Order', href: TOAST_MENU_URL, external: true },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full bg-white border-b-2 border-[#1B75BC] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.12)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 lg:px-16">
        {/* Official De Rice Logo */}
        <a
          href="#home"
          className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
          aria-label="De Rice Thai & Japanese Cuisine"
        >
          <img
            src="./images/derice/logo.png"
            alt="De Rice Thai & Japanese Cuisine"
            className="h-[68px] w-auto object-contain"
          />
        </a>

        {/* Primary Navigation — exact dericeiowa.com links */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => {
            const props = item.external
              ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
              : { href: item.href }

            if (item.active) {
              return (
                <a
                  key={item.label}
                  {...props}
                  className="rounded-[2px] bg-[#EAA422] px-4 py-1.5 text-[13px] font-semibold tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#d69319]"
                >
                  {item.label}
                </a>
              )
            }
            return (
              <a
                key={item.label}
                {...props}
                className="text-[13px] font-medium tracking-[0.06em] text-black transition-colors duration-150 hover:text-[#1B75BC]"
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right Phone Action */}
        <div className="hidden lg:flex items-center">
          <a
            href="tel:+1-515-635-0682"
            className="text-[13px] font-semibold tracking-[0.08em] text-[#484D56] transition-colors duration-150 hover:text-[#1B75BC]"
          >
            515-635-0682
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-[2px] border border-[#D5DCE2] text-black cursor-pointer"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E5E7EB] bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-[2px] px-3 py-2.5 text-[14px] font-medium ${
                    item.active
                      ? 'bg-[#EAA422] text-white'
                      : 'text-black hover:bg-[#F4F2EE]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="tel:+1-515-635-0682"
                className="mt-2 border-t border-[#E5E7EB] pt-3 text-center text-[13px] font-semibold tracking-[0.08em] text-[#1B75BC]"
              >
                515-635-0682
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
