export default function Footer() {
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
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-6 py-14 md:flex-row md:items-center lg:px-16">
        {/* Clean De Rice Wordmark Crest */}
        <a href="#home" className="flex items-center gap-3.5">
          <img
            src="./images/derice/hero-emblem.png"
            alt="De Rice emblem"
            className="h-12 w-12 object-contain"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[28px] font-semibold tracking-[0.08em] text-white">
              DE RICE
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#EAA422]">
              THAI &amp; JAPANESE CUISINE
            </span>
          </div>
        </a>

        {/* Contact Details */}
        <div className="flex flex-col gap-1.5 text-[14px] leading-[24px] text-white md:text-right">
          <span>8460 Birchwood Ct, Suie#100, Johnston, Iowa 50131</span>
          <a href="tel:+1-515-635-0682" className="hover:underline">
            Tel: 515-635-0682
          </a>
          <a href="mailto:dericejohnston@gmail.com" className="hover:underline">
            Email: dericejohnston@gmail.com
          </a>
        </div>
      </div>

      {/* Credits Bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-6 py-5 text-[12px] text-[#F2E6DA] sm:flex-row lg:px-16">
          <span>© 2020 Dericeiowa.com Designed by NuchDesigns.com</span>
          <div className="flex items-center gap-6">
            <a href="#our-story" className="hover:text-white">Our Story</a>
            <a
              href="https://www.toasttab.com/derice-iowa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Menu
            </a>
            <a href="#gallery" className="hover:text-white">Gallery</a>
            <a href="#contact" className="hover:text-white">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
