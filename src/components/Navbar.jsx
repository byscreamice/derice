import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export const TABS = [
  { id: 'overview', label: 'Home' },
  { id: 'kitchen-3d', label: '3D Kitchen' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'visit', label: 'Hours & Contact' },
]

export default function Navbar({ activeTab, onTabChange }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const selectTab = (id) => {
    onTabChange(id)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white border-b-2 border-[#1B75BC] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.1)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
        {/* Official De Rice Logo */}
        <button
          type="button"
          onClick={() => selectTab('overview')}
          className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90 cursor-pointer"
          aria-label="De Rice Thai & Japanese Cuisine Home"
        >
          <img
            src="./images/derice/logo.png"
            alt="De Rice Thai & Japanese Cuisine"
            className="h-[64px] w-auto object-contain"
          />
        </button>

        {/* Organized Desktop Tabs */}
        <nav
          className="hidden md:flex items-center gap-2 lg:gap-4"
          aria-label="Primary sections"
          role="tablist"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(tab.id)}
                className={`relative rounded-[2px] px-4 py-2 font-display text-[15px] font-medium uppercase tracking-[0.1em] transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#EAA422] text-white'
                    : 'text-[#1A1A1A] hover:text-[#1B75BC]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 font-display text-[15px] font-medium uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors duration-150 hover:text-[#1B75BC]"
          >
            Menu
          </a>
        </nav>

        {/* Right Actions on Desktop */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:+1-515-635-0682"
            className="hidden lg:inline-block text-[13px] font-semibold tracking-[0.06em] text-[#484D56] transition-colors duration-150 hover:text-[#1B75BC]"
          >
            515-635-0682
          </a>
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center justify-center rounded-[2px] bg-[#1B75BC] px-5 font-display text-[14px] font-medium uppercase tracking-[0.12em] text-white transition-colors duration-150 hover:bg-[#15629E]"
          >
            Order Online
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex md:hidden h-10 w-10 items-center justify-center rounded-[2px] border border-[#D5DCE2] text-black cursor-pointer"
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
            className="overflow-hidden border-t border-[#E5E7EB] bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`rounded-[2px] px-3 py-2.5 text-left font-display text-[16px] font-medium uppercase tracking-[0.08em] cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#EAA422] text-white'
                      : 'text-[#1A1A1A] hover:bg-[#F4F2EE]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <a
                href={TOAST_MENU_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="rounded-[2px] px-3 py-2.5 font-display text-[16px] font-medium uppercase tracking-[0.08em] text-[#1A1A1A] hover:bg-[#F4F2EE]"
              >
                Menu
              </a>
              <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E5E7EB] pt-3">
                <a
                  href="tel:+1-515-635-0682"
                  className="text-center text-[13px] font-semibold tracking-[0.08em] text-[#484D56]"
                >
                  515-635-0682
                </a>
                <a
                  href={TOAST_MENU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center rounded-[2px] bg-[#1B75BC] font-display text-[14px] font-medium uppercase tracking-[0.12em] text-white"
                >
                  Order Online
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
