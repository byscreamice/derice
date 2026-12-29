import { ArrowUpRight } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export default function Footer() {
  return (
    <footer
      id="visit"
      className="relative z-10 w-full border-y-[10px] border-[#1B75BC] bg-[#80440F] px-6 pt-24 pb-12 lg:px-12"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Closing CTA */}
        <div className="flex flex-col items-start justify-between gap-10 pb-16 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#EAA422]">
              Visit Johnston
            </p>
            <h2 className="mt-4 max-w-[680px] font-display text-[clamp(2.5rem,6vw,5.2rem)] leading-[0.98] font-bold text-white">
              Ready for tonight&apos;s table.
            </h2>
          </div>

          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] items-center gap-2.5 rounded-full bg-[#1B75BC] px-9 font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#15629E]"
          >
            <span>Order Online</span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* Hours & Contact Facts */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/20 py-14 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-2 text-[14px] text-[#F2E6DA]">
            <span className="font-mono-label mb-1 text-[11px] uppercase tracking-[0.18em] text-[#EAA422]">
              Location
            </span>
            <span>8460 Birchwood Ct, Suite #100</span>
            <span>Johnston, Iowa 50131</span>
          </div>

          <div className="flex flex-col gap-2 text-[14px] text-[#F2E6DA]">
            <span className="font-mono-label mb-1 text-[11px] uppercase tracking-[0.18em] text-[#EAA422]">
              Hours
            </span>
            <span>Mon–Thu: 11 AM–2 PM · 5–9 PM</span>
            <span>Fri: 11 AM–2 PM · 5–10 PM</span>
            <span>Sat: 12–10 PM · Sun: 12–9 PM</span>
          </div>

          <div className="flex flex-col gap-2 text-[14px] text-[#F2E6DA]">
            <span className="font-mono-label mb-1 text-[11px] uppercase tracking-[0.18em] text-[#EAA422]">
              Contact
            </span>
            <a href="tel:+1-515-635-0682" className="w-fit hover:text-white">
              515-635-0682
            </a>
            <a
              href="mailto:dericejohnston@gmail.com"
              className="w-fit hover:text-white"
            >
              dericejohnston@gmail.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/20 pt-8 text-[12px] text-[#F2E6DA] sm:flex-row sm:items-center">
          <span>© 2026 Dericeiowa.com</span>
          <span className="font-mono-label text-[11px] uppercase tracking-[0.16em]">
            De Rice · Johnston, IA
          </span>
        </div>
      </div>
    </footer>
  )
}
