import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, Phone } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

const FEATURE_CARDS = [
  {
    title: 'Tasting Menu',
    cta: 'See Our Menu >',
    href: TOAST_MENU_URL,
    external: true,
    image: './images/derice/card-pad-thai.jpg',
    alt: 'Shrimp Pad Thai with lime wedges',
    variant: 'blue',
  },
  {
    title: 'Restaurant Hours',
    cta: 'See Hours >',
    href: '#hours',
    image: './images/derice/interior-sushi-mural.jpg',
    alt: 'Sushi bar counter beneath the Japanese mural',
    variant: 'white',
  },
  {
    title: 'Our Location',
    cta: 'Contact Us >',
    href: '#contact',
    image: './images/derice/card-location-plate.jpg',
    alt: 'Table setting with blue-rimmed plate',
    variant: 'blue',
  },
]

const GALLERY_PHOTOS = [
  { src: './images/renders/pad-thai-3d.jpg', title: 'Shrimp Pad Thai', category: 'Thai Cuisine' },
  { src: './images/derice/hero-sushi.jpg', title: 'Assorted Nigiri Platter', category: 'Sushi & Sashimi' },
  { src: './images/derice/hero-curry.jpg', title: 'Thai Red Curry', category: 'Thai Cuisine' },
  { src: './images/derice/dish-sushi-flatlay.jpg', title: 'Chef Sushi & Roll Spread', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-hero-green-curry.jpg', title: 'Thai Green Curry', category: 'Thai Cuisine' },
  { src: './images/derice/dish-salmon-sashimi.jpg', title: 'Fresh Salmon Sashimi', category: 'Sushi & Sashimi' },
  { src: './images/derice/dish-orange-chicken.jpg', title: 'Glazed Orange Chicken', category: 'Thai Cuisine' },
  { src: './images/derice/interior-sushi-mural.jpg', title: 'Sushi Bar & Mural', category: 'Interior' },
  { src: './images/derice/interior-booths.jpg', title: 'Booth Seating', category: 'Interior' },
  { src: './images/derice/story-sushi.jpg', title: 'Nigiri & Gunkan on Slate', category: 'Sushi & Sashimi' },
  { src: './images/derice/dish-chicken-noodles.jpg', title: 'Stir-Fried Chicken Noodles', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-green-curry-bowl.jpg', title: 'Green Curry with Thai Basil', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-sushi-platter.jpg', title: 'Mixed Sushi & Maki Platter', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-nigiri-trio.jpg', title: 'Nigiri Trio', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-pad-see-ew.jpg', title: 'Pad See Ew', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-curry-puffs.jpg', title: 'Crispy Curry Puffs', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-tom-kha.jpg', title: 'Tom Kha Kai', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-fried-rice.jpg', title: 'Thai Fried Rice', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-sushi-teapot.jpg', title: 'Sushi Board & Tea Service', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-panang-curry.jpg', title: 'Panang Curry', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-salmon-roll.jpg', title: 'Salmon & Cream Cheese Roll', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-green-curry-slate.jpg', title: 'Green Curry on Slate', category: 'Thai Cuisine' },
  { src: './images/derice/gallery-salmon-bowls.jpg', title: 'Salmon Sashimi Bowls', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-pad-thai-closeup.jpg', title: 'Specialty Roll with Ikura', category: 'Sushi & Sashimi' },
  { src: './images/derice/interior-bar-dining.jpg', title: 'Dining Room & Bar', category: 'Interior' },
  { src: './images/derice/interior-partition.jpg', title: 'Main Dining Area', category: 'Interior' },
  { src: './images/derice/interior-bar-counter.jpg', title: 'Curved Bar Counter', category: 'Interior' },
  { src: './images/derice/exterior-storefront.jpg', title: 'Johnston Storefront', category: 'Interior' },
]

const CATEGORIES = ['All', 'Thai Cuisine', 'Sushi & Sashimi', 'Interior']

const SCHEDULE = [
  { day: 'Monday–Thursday', hours: 'LUNCH: 11 AM - 2 PM  |  DINNER: 5 PM - 9 PM' },
  { day: 'Friday', hours: 'LUNCH: 11 AM - 2 PM  |  DINNER: 5 PM - 10 PM' },
  { day: 'Saturday', hours: '12 PM - 10 PM' },
  { day: 'Sunday', hours: '12 PM - 9 PM' },
]

export default function MainSections() {
  const [category, setCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const filtered =
    category === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === category)

  const displayed = category === 'All' && !showAll ? filtered.slice(0, 9) : filtered

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((p) => (p + 1) % displayed.length)
      if (e.key === 'ArrowLeft') setLightboxIdx((p) => (p - 1 + displayed.length) % displayed.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, displayed.length])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim()) return
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <>
      {/* 3-Card Row (#1B75BC / #FFFFFF / #1B75BC) */}
      <section
        className="w-full px-6 py-20 lg:px-12 lg:py-24"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url("./images/derice/bg-spices.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-7 md:grid-cols-3">
          {FEATURE_CARDS.map((card) => {
            const isBlue = card.variant === 'blue'
            return (
              <a
                key={card.title}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className={`group flex flex-col overflow-hidden rounded-[2px] border shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-1 ${
                  isBlue
                    ? 'border-[#8892A1] bg-[#1B75BC] text-white'
                    : 'border-[#D5DCE2] bg-white text-black'
                }`}
              >
                <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
                  <h3 className="font-display text-[38px] leading-[1.06] font-semibold uppercase tracking-[0.04em]">
                    {card.title}
                  </h3>
                  <div
                    className={`my-5 h-[2px] w-14 border-y ${
                      isBlue ? 'border-white/70' : 'border-[#484D56]/60'
                    }`}
                  />
                  <span
                    className={`font-display text-[15px] font-medium uppercase tracking-[0.12em] ${
                      isBlue ? 'text-white' : 'text-[#1B75BC]'
                    }`}
                  >
                    {card.cta}
                  </span>
                </div>
                <div className="aspect-[3/2] w-full overflow-hidden bg-black">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* Clean Curated Gallery */}
      <section id="gallery" className="w-full bg-[#F4F2EE] px-6 py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[48px] leading-[1] font-semibold uppercase tracking-[0.04em] text-black sm:text-[56px]">
                Gallery
              </h2>
              <svg width="76" height="14" viewBox="47.499 83.002 105.003 33.999" fill="none" aria-hidden="true" className="mt-3">
                <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#1B75BC" strokeWidth="4" strokeLinecap="round" />
                <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#1B75BC" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat)
                    setLightboxIdx(null)
                    if (cat !== 'All') setShowAll(false)
                  }}
                  className={`rounded-[2px] px-4 py-2 font-display text-[14px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#1B75BC] text-white'
                      : 'border border-[#D5DCE2] bg-white text-[#2F2E2E] hover:border-[#1B75BC] hover:text-[#1B75BC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#E5E2DC] text-left cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="font-display text-[20px] font-medium uppercase tracking-[0.04em] text-white">
                    {photo.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {category === 'All' && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((p) => !p)}
                className="flex h-[48px] items-center justify-center rounded-[2px] border border-[#1B75BC] bg-transparent px-9 font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-[#1B75BC] transition-colors hover:bg-[#1B75BC] hover:text-white cursor-pointer"
              >
                {showAll ? 'Show Less' : `View All Photos (${GALLERY_PHOTOS.length})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Opening Hours (#484D56 stone -> #80440F wood -> #F4EEE6 cream) */}
      <section
        id="hours"
        className="w-full px-6 py-20 lg:px-12 lg:py-24"
        style={{
          backgroundImage:
            'linear-gradient(rgba(72,77,86,0.72), rgba(72,77,86,0.72)), url("./images/derice/bg-stone.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="mx-auto max-w-[1280px] rounded-[2px] border-t-4 border-[#1B75BC] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.35)]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(128,68,15,0.58), rgba(128,68,15,0.58)), url("./images/derice/bg-wood.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="flex flex-col items-start gap-12 rounded-[2px] bg-[#F4EEE6]/95 p-8 sm:p-12 lg:flex-row lg:gap-16 lg:p-16">
            <div className="flex w-full flex-col gap-5 lg:w-[360px] lg:shrink-0">
              <h2 className="font-display text-[48px] leading-[1] font-semibold uppercase tracking-[0.04em] text-black sm:text-[56px]">
                OPENING HOURS
              </h2>
              <svg width="76" height="14" viewBox="47.499 83.002 105.003 33.999" fill="none" aria-hidden="true">
                <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#C52D27" strokeWidth="4" strokeLinecap="round" />
                <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#C52D27" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <a
                href="tel:+1-515-635-0682"
                className="mt-2 inline-flex h-[50px] w-fit items-center gap-2.5 rounded-[2px] bg-[#C52D27] px-8 font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ad2621]"
              >
                <Phone size={15} strokeWidth={1.6} />
                <span>Call Now!</span>
              </a>
            </div>

            <div className="flex w-full flex-1 flex-col">
              {SCHEDULE.map((row, idx) => (
                <div
                  key={row.day}
                  className={`flex flex-col gap-1.5 border-t border-[#D5CBBF] py-5 ${
                    idx === SCHEDULE.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span className="font-display text-[15px] font-semibold uppercase tracking-[0.12em] text-[#1B75BC]">
                    {row.day}
                  </span>
                  <span className="font-display text-[22px] font-medium uppercase tracking-[0.03em] text-black sm:text-[26px]">
                    {row.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us (#1B75BC Seigaiha wave band + Google Map) */}
      <section id="contact" className="w-full">
        <div
          className="w-full px-6 py-20 lg:px-12 lg:py-24"
          style={{
            backgroundImage:
              'linear-gradient(rgba(27,117,188,0.88), rgba(27,117,188,0.88)), url("./images/derice/bg-seigaiha.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-12 lg:flex-row lg:gap-16">
            <div className="flex w-full flex-col gap-6 lg:w-[440px] lg:shrink-0">
              <div>
                <h2 className="font-display text-[48px] leading-[1] font-semibold uppercase tracking-[0.04em] text-white sm:text-[56px]">
                  Contact Us
                </h2>
                <svg width="76" height="14" viewBox="47.499 83.002 105.003 33.999" fill="none" aria-hidden="true" className="mt-3">
                  <path d="M51 90c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#EAA422" strokeWidth="4" strokeLinecap="round" />
                  <path d="M51 102c12 0 12 8 24 8s12-8 24-8 12 8 24 8 12-8 24-8" stroke="#EAA422" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-4 pt-2 text-[17px] leading-[28px] text-white">
                <p>8460 Birchwood Ct, Suite #100, Johnston, Iowa 50131</p>
                <p>
                  Tel:{' '}
                  <a href="tel:+1-515-635-0682" className="font-medium hover:underline">
                    515-635-0682
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a href="mailto:dericejohnston@gmail.com" className="font-medium hover:underline">
                    dericejohnston@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex w-full flex-1 flex-col gap-6">
              <h3 className="font-display text-[34px] leading-[38px] font-medium uppercase tracking-[0.04em] text-white">
                Tell us your experience!
              </h3>
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-name" className="text-[13px] font-medium text-white">
                      Name <span className="text-[#EAA422]">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        setSubmitted(false)
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }}
                      placeholder="Your name"
                      className="h-12 rounded-[2px] bg-white px-4 text-[15px] text-[#1C3766] placeholder:text-[#6B7280] focus:outline-2 focus:outline-[#EAA422]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-email" className="text-[13px] font-medium text-white">
                      Email <span className="text-[#EAA422]">*</span>
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setSubmitted(false)
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }}
                      placeholder="you@example.com"
                      className="h-12 rounded-[2px] bg-white px-4 text-[15px] text-[#1C3766] placeholder:text-[#6B7280] focus:outline-2 focus:outline-[#EAA422]"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="c-msg" className="text-[13px] font-medium text-white">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setSubmitted(false)
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }}
                    placeholder="Share your visit, favorite dish, or question"
                    className="rounded-[2px] bg-white p-4 text-[15px] text-[#1C3766] placeholder:text-[#6B7280] focus:outline-2 focus:outline-[#EAA422]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="h-12 rounded-[2px] bg-[#484D56] px-10 font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#383c44] cursor-pointer"
                  >
                    Send
                  </button>
                  {submitted && (
                    <span role="status" className="text-[14px] font-medium text-white">
                      Success! Message received.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="h-[340px] w-full bg-[#E5E7EB]">
          <iframe
            title="De Rice Location Map"
            src="https://maps.google.com/maps?q=8460+Birchwood+Ct+Suite+100,+Johnston,+IA+50131&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && displayed[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-6"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close photo"
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 cursor-pointer"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p - 1 + displayed.length) % displayed.length)
            }}
            aria-label="Previous photo"
            className="absolute left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="flex max-h-[86vh] max-w-[960px] flex-col items-center gap-4">
            <img
              src={displayed[lightboxIdx].src}
              alt={displayed[lightboxIdx].title}
              className="max-h-[75vh] w-full rounded-[2px] object-contain"
            />
            <p className="font-display text-[22px] font-medium uppercase tracking-[0.06em] text-white">
              {displayed[lightboxIdx].title}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p + 1) % displayed.length)
            }}
            aria-label="Next photo"
            className="absolute right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </>
  )
}
