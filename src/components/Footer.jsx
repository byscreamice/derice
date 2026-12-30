import { ArrowUpRight } from 'lucide-react'
import { TOAST_MENU_URL } from '../data/toastMenu.js'

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t-[3px] border-[#1B75BC] bg-[#5C310C] py-14">
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-8 pb-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="./images/derice/hero-emblem.png"
              alt=""
              aria-hidden="true"
              className="h-10 w-10 object-contain"
            />
            <div>
              <span className="block font-display text-[22px] font-semibold uppercase tracking-[0.06em] text-white">
                De Rice
              </span>
              <span className="block text-[13px] text-[#EED9C4]">
                Thai &amp; Japanese Cuisine, Johnston, Iowa
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#F5EAE0]">
            <a href="#story" className="transition-colors hover:text-[#EAA422]">
              Our Story
            </a>
            <a href="#menu-preview" className="transition-colors hover:text-[#EAA422]">
              Menu
            </a>
            <a href="#showcase" className="transition-colors hover:text-[#EAA422]">
              Gallery
            </a>
            <a href="#visit" className="transition-colors hover:text-[#EAA422]">
              Hours
            </a>
            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#1B75BC] px-5 font-display text-[14px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#15629E]"
            >
              <span>Order Online</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-[13px] text-[#EED9C4] sm:flex-row sm:items-center">
          <span>© 2026 Dericeiowa.com</span>
          <span>8460 Birchwood Ct, Suite #100, Johnston, IA 50131</span>
        </div>
      </div>
    </footer>
  )
}
