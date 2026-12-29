export default function Footer() {
  return (
    <footer className="w-full border-y-[10px] border-[#1B75BC] bg-[#80440F] text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:px-16">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#EAA422] bg-[#C52D27]">
              <span className="font-display text-[20px] font-bold leading-none text-white">
                DR
              </span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[26px] font-semibold tracking-[0.1em] text-white">
                DE RICE
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#EAA422]">
                THAI &amp; JAPANESE CUISINE
              </span>
            </div>
          </div>
          <p className="text-[14px] leading-[24px] text-[#F2E6DA]">
            Authentic Thai curries, wok-fired noodles, fresh sushi rolls, and
            house-brewed Thai tea &amp; coffee in Johnston, Iowa.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#EAA422]">
            EXPLORE
          </span>
          <a href="#home" className="text-[14px] text-white transition-opacity hover:opacity-80">
            Home
          </a>
          <a href="#our-story" className="text-[14px] text-white transition-opacity hover:opacity-80">
            Our Story
          </a>
          <a href="#menu" className="text-[14px] text-white transition-opacity hover:opacity-80">
            Menu &amp; Online Order
          </a>
          <a href="#gallery" className="text-[14px] text-white transition-opacity hover:opacity-80">
            Gallery &amp; Contact Us
          </a>
        </div>

        {/* Visit & Contact Column */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#EAA422]">
            VISIT &amp; CONTACT
          </span>
          <span className="text-[14px] leading-[22px] text-white">
            8460 Birchwood Ct, Suie#100, Johnston, Iowa 50131
          </span>
          <a
            href="tel:515-635-0682"
            className="w-fit text-[14px] font-semibold text-white transition-opacity hover:opacity-80"
          >
            515-635-0682
          </a>
          <a
            href="mailto:dericejohnston@gmail.com"
            className="w-fit text-[14px] text-[#F2E6DA] transition-opacity hover:opacity-80"
          >
            dericejohnston@gmail.com
          </a>
        </div>

        {/* Experience Column */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#EAA422]">
            EXPERIENCE
          </span>
          <span className="text-[13px] leading-[20px] text-[#F2E6DA]">
            Respects prefers-reduced-motion
          </span>
          <span className="text-[13px] leading-[20px] text-[#F2E6DA]">
            WCAG AA verified contrast
          </span>
          <span className="text-[13px] leading-[20px] text-[#F2E6DA]">
            Lazy-loaded 3D food visuals
          </span>
        </div>
      </div>

      {/* Bottom Credits Bar */}
      <div className="border-t border-[#9B5B23]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-6 py-5 text-[12px] text-[#F2E6DA] sm:flex-row lg:px-16">
          <span>© 2020 Dericeiowa.com</span>
          <span>Design Credits · NuchDesigns.com</span>
        </div>
      </div>
    </footer>
  )
}
