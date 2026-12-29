import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Online Order', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
]

const MORE_LINKS = [
  { label: 'Opening Hours', href: '#hours' },
  { label: 'Leave Feedback', href: '#feedback' },
  { label: 'Call 515-635-0682', href: 'tel:515-635-0682' },
]

export default function Navbar() {
  const [moreOpen, setMoreOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-[#1B75BC] shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 lg:px-16">
        {/* Brand Crest */}
        <a
          href="#home"
          className="flex items-center gap-3 rounded-[2px] bg-[#1B75BC] px-4 py-2.5 transition-transform duration-200 active:scale-[0.98]"
          aria-label="De Rice Thai & Japanese Cuisine Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="14" cy="14" r="12.5" stroke="#EAA422" strokeWidth="1.25" />
            <path
              d="M9 17.5C11.5 17.5 14 14.5 14 9.5C14 14.5 16.5 17.5 19 17.5"
              stroke="#EAA422"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <line
              x1="8"
              y1="20"
              x2="20"
              y2="20"
              stroke="#EAA422"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[22px] font-semibold tracking-[0.12em] text-white">
              DE RICE
            </span>
            <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] text-[#EAA422]">
              THAI &amp; JAPANESE
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) =>
            item.active ? (
              <a
                key={item.label}
                href={item.href}
                className="rounded-[2px] bg-[#EAA422] px-3.5 py-1.5 text-[13px] font-semibold tracking-[0.06em] text-white transition-transform duration-150 hover:bg-[#d9951a] active:scale-[0.98]"
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-[13px] font-medium tracking-[0.06em] text-black transition-colors duration-150 hover:text-[#1B75BC]"
              >
                {item.label}
              </a>
            )
          )}

          {/* More Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className="flex items-center gap-1 text-[13px] font-medium tracking-[0.06em] text-black transition-colors duration-150 hover:text-[#1B75BC] cursor-pointer"
            >
              <span>More</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-3 w-48 rounded-[2px] border border-[#D5DCE2] bg-white py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                >
                  {MORE_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2 text-[13px] font-medium text-[#2F2E2E] transition-colors hover:bg-[#1B75BC] hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:515-635-0682"
            className="text-[12px] font-medium tracking-[0.1em] text-[#484D56] transition-colors hover:text-[#1B75BC]"
          >
            515-635-0682
          </a>
          <a
            href="#menu"
            className="flex h-9 items-center justify-center rounded-full border border-[#1B75BC] bg-[#1B75BC] px-4.5 text-[11px] font-semibold tracking-[0.14em] text-white transition-all duration-200 hover:bg-[#15629E] active:scale-[0.98]"
          >
            ORDER ONLINE
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-[2px] border border-[#D5DCE2] text-black"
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
              {MORE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[2px] px-3 py-2.5 text-[14px] font-medium text-[#484D56] hover:bg-[#F4F2EE]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-[#E5E7EB] pt-3">
                <a
                  href="tel:515-635-0682"
                  className="text-center text-[13px] font-semibold tracking-[0.08em] text-[#484D56]"
                >
                  515-635-0682
                </a>
                <a
                  href="#menu"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center rounded-full bg-[#1B75BC] text-[12px] font-semibold tracking-[0.14em] text-white"
                >
                  ORDER ONLINE
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
