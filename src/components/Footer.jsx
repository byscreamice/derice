export default function Footer({ onTabChange }) {
  const go = (tabId) => {
    if (onTabChange) {
      onTabChange(tabId)
      return
    }
    window.location.hash = tabId
  }

  return (
    <footer
      className="w-full border-y-[10px] border-[#1B75BC] text-white"
      style={{
        backgroundImage:
          'linear-gradient(rgba(128,68,15,0.88), rgba(128,68,15,0.88)), url("./images/derice/bg-parchment.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-10 px-6 py-14 md:flex-row md:items-center lg:px-16">
        <button
          type="button"
          onClick={() => go('overview')}
          className="flex items-center gap-3.5 text-left cursor-pointer"
        >
          <img
            src="./images/derice/hero-emblem.png"
            alt="De Rice emblem"
            className="h-12 w-12 object-contain"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[30px] font-bold uppercase tracking-[0.06em] text-white">
              DE RICE
            </span>
            <span className="mt-1 font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAA422]">
              Thai &amp; Japanese Cuisine
            </span>
          </div>
        </button>

        <div className="flex flex-col gap-1.5 text-[14px] leading-[24px] text-white md:text-right">
          <span>8460 Birchwood Ct, Suite #100, Johnston, Iowa 50131</span>
          <a href="tel:+1-515-635-0682" className="hover:underline">
            Tel: 515-635-0682
          </a>
          <a href="mailto:dericejohnston@gmail.com" className="hover:underline">
            Email: dericejohnston@gmail.com
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-6 py-5 text-[13px] text-[#F2E6DA] sm:flex-row lg:px-16">
          <span>© 2026 Dericeiowa.com</span>
          <div className="flex flex-wrap items-center gap-6 font-display text-[13px] uppercase tracking-[0.1em]">
            <button type="button" onClick={() => go('overview')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => go('kitchen-3d')} className="hover:text-white cursor-pointer">
              3D Kitchen
            </button>
            <a
              href="https://www.toasttab.com/derice-iowa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Menu
            </a>
            <button type="button" onClick={() => go('gallery')} className="hover:text-white cursor-pointer">
              Gallery
            </button>
            <button type="button" onClick={() => go('visit')} className="hover:text-white cursor-pointer">
              Hours &amp; Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
