import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]
const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'
const INITIAL_VISIBLE = 9

// 10-photo slideshow inside the center card (all original homepage slideshow images)
const CENTER_SLIDESHOW = [
  { src: './images/derice/interior-bar-dining.jpg', alt: 'Curved bar and dining room view inside De Rice' },
  { src: './images/derice/interior-partition.jpg', alt: 'Dining area with wooden railing looking toward the sushi bar mural' },
  { src: './images/derice/interior-bar-counter.jpg', alt: 'Bar counter with wooden stools and backlit display' },
  { src: './images/derice/exterior-storefront.jpg', alt: 'De Rice brick exterior storefront in Johnston, Iowa' },
  { src: './images/derice/interior-booths.jpg', alt: 'Dining booths beneath black pendant lights' },
  { src: './images/derice/interior-sushi-mural.jpg', alt: 'Sushi bar counter beneath the Japanese mural' },
  { src: './images/derice/dish-orange-chicken.jpg', alt: 'Glazed orange chicken with steamed white rice' },
  { src: './images/derice/dish-sushi-flatlay.jpg', alt: 'Sushi rolls and nigiri spread on wood and slate' },
  { src: './images/derice/dish-salmon-sashimi.jpg', alt: 'Fresh salmon sashimi on shredded daikon' },
  { src: './images/derice/dish-chicken-noodles.jpg', alt: 'Stir-fried noodles with chicken and vegetables' },
]

// Complete collection of all 29 unique restaurant photographs from dericeiowa.com & /our-gallery
const GALLERY_PHOTOS = [
  { src: './images/derice/hero-sushi.jpg', title: 'Assorted Nigiri Platter', category: 'Sushi & Sashimi' },
  { src: './images/derice/hero-curry.jpg', title: 'Thai Red Curry', category: 'Thai Cuisine' },
  { src: './images/derice/card-pad-thai.jpg', title: 'Shrimp Pad Thai', category: 'Thai Cuisine' },
  { src: './images/derice/dish-sushi-flatlay.jpg', title: 'Chef Sushi & Roll Spread', category: 'Sushi & Sashimi' },
  { src: './images/derice/gallery-hero-green-curry.jpg', title: 'Thai Green Curry', category: 'Thai Cuisine' },
  { src: './images/derice/dish-salmon-sashimi.jpg', title: 'Fresh Salmon Sashimi', category: 'Sushi & Sashimi' },
  { src: './images/derice/dish-orange-chicken.jpg', title: 'Glazed Orange Chicken', category: 'Thai Cuisine' },
  { src: './images/derice/interior-sushi-mural.jpg', title: 'Sushi Bar & Mural', category: 'Interior' },
  { src: './images/derice/interior-booths.jpg', title: 'Booth Seating', category: 'Interior' },
  // Remaining photos revealed via "View More" or category filter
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
  { src: './images/derice/card-location-plate.jpg', title: 'Table Setting & Lime', category: 'Interior' },
  { src: './images/derice/interior-bar-dining.jpg', title: 'Dining Room & Bar', category: 'Interior' },
  { src: './images/derice/interior-partition.jpg', title: 'Main Dining Area', category: 'Interior' },
  { src: './images/derice/interior-bar-counter.jpg', title: 'Curved Bar Counter', category: 'Interior' },
  { src: './images/derice/exterior-storefront.jpg', title: 'Johnston Storefront', category: 'Interior' },
]

const CATEGORIES = ['All', 'Thai Cuisine', 'Sushi & Sashimi', 'Interior']

export default function FeatureCardsAndGallery() {
  const shouldReduceMotion = useReducedMotion()
  const [slideIdx, setSlideIdx] = useState(0)
  const [category, setCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const filteredPhotos =
    category === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === category)

  const displayedPhotos =
    category === 'All' && !showAll
      ? filteredPhotos.slice(0, INITIAL_VISIBLE)
      : filteredPhotos

  // Quiet auto-advance on the center card slideshow
  useEffect(() => {
    if (shouldReduceMotion) return
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CENTER_SLIDESHOW.length)
    }, 4600)
    return () => clearInterval(timer)
  }, [shouldReduceMotion])

  // Keyboard navigation in lightbox
  useEffect(() => {
    function handleKeyDown(e) {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % displayedPhotos.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + displayedPhotos.length) % displayedPhotos.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIdx, displayedPhotos.length])

  return (
    <>
      {/* 3-Card Feature Row matching original color sequence (#1B75BC / #FFFFFF / #1B75BC) */}
      <section
        id="menu"
        className="w-full px-6 py-20 lg:px-16 lg:py-24"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url("./images/derice/bg-spices.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-7 md:grid-cols-3">
          {/* Card 1: Tasting Menu */}
          <motion.a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            className="group flex flex-col overflow-hidden rounded-[2px] border border-[#8892A1] bg-[#1B75BC] shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center text-white">
              <h3 className="font-display text-[40px] leading-[1.05] font-semibold uppercase tracking-[0.04em]">
                Tasting
                <br />
                Menu
              </h3>
              <div className="my-5 h-[2px] w-14 border-y border-white/75" />
              <span className="font-display text-[15px] font-medium uppercase tracking-[0.12em] transition-transform duration-200 group-hover:translate-x-1">
                See Our Menu &gt;
              </span>
            </div>
            <div className="aspect-[3/2] w-full overflow-hidden bg-black">
              <img
                src="./images/derice/card-pad-thai.jpg"
                alt="Shrimp Pad Thai with bean sprouts and lime wedges"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.a>

          {/* Card 2: Embedded Slideshow + Restaurant Hours */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.05, ease: EASE }}
            className="flex flex-col overflow-hidden rounded-[2px] border border-[#D5DCE2] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#121210]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={CENTER_SLIDESHOW[slideIdx].src}
                  src={CENTER_SLIDESHOW[slideIdx].src}
                  alt={CENTER_SLIDESHOW[slideIdx].alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            <a
              href="#hours"
              className="group flex flex-1 flex-col items-center justify-center px-8 py-12 text-center text-[#484D56]"
            >
              <h3 className="font-display text-[40px] leading-[1.05] font-semibold uppercase tracking-[0.04em] text-black">
                Restaurant
                <br />
                Hours
              </h3>
              <div className="my-5 h-[2px] w-14 border-y border-[#484D56]/60" />
              <span className="font-display text-[15px] font-medium uppercase tracking-[0.12em] text-[#1B75BC] transition-transform duration-200 group-hover:translate-x-1">
                See Hours &gt;
              </span>
            </a>
          </motion.div>

          {/* Card 3: Our Location */}
          <motion.a
            href="#contact"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.1, ease: EASE }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            className="group flex flex-col overflow-hidden rounded-[2px] border border-[#8892A1] bg-[#1B75BC] shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center text-white">
              <h3 className="font-display text-[40px] leading-[1.05] font-semibold uppercase tracking-[0.04em]">
                Our
                <br />
                Location
              </h3>
              <div className="my-5 h-[2px] w-14 border-y border-white/75" />
              <span className="font-display text-[15px] font-medium uppercase tracking-[0.12em] transition-transform duration-200 group-hover:translate-x-1">
                Contact Us &gt;
              </span>
            </div>
            <div className="aspect-[3/2] w-full overflow-hidden bg-black">
              <img
                src="./images/derice/card-location-plate.jpg"
                alt="Blue-rimmed white plate with fresh lime wedge"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.a>
        </div>
      </section>

      {/* Curated Gallery — 9 photos initially on All, expandable to all 29 original photos */}
      <section
        id="gallery"
        className="w-full bg-[#F4F2EE] px-6 py-20 lg:px-16 lg:py-24"
      >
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
                    setLightboxIdx(null)
                    setCategory(cat)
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
            {displayedPhotos.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#E5E2DC] text-left cursor-pointer focus:outline-2 focus:outline-[#1B75BC]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-250 group-hover:opacity-100">
                  <span className="font-display text-[20px] font-medium uppercase tracking-[0.04em] text-white">
                    {photo.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Clean View More / Show Less Toggle for All tab */}
          {category === 'All' && (
            <div className="mt-10 flex justify-center">
              <motion.button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="flex h-[48px] items-center justify-center rounded-[2px] border border-[#1B75BC] bg-transparent px-9 font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-[#1B75BC] transition-colors duration-200 hover:bg-[#1B75BC] hover:text-white cursor-pointer"
              >
                {showAll ? 'Show Less' : `View All Photos (${GALLERY_PHOTOS.length})`}
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && displayedPhotos[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={displayedPhotos[lightboxIdx].title}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIdx((prev) => (prev - 1 + displayedPhotos.length) % displayedPhotos.length)
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={displayedPhotos[lightboxIdx].src}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[86vh] w-full max-w-[960px] flex-col items-center gap-4"
            >
              <img
                src={displayedPhotos[lightboxIdx].src}
                alt={displayedPhotos[lightboxIdx].title}
                className="max-h-[75vh] w-full rounded-[2px] object-contain"
              />
              <p className="font-display text-[24px] font-medium uppercase tracking-[0.06em] text-white">
                {displayedPhotos[lightboxIdx].title}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIdx((prev) => (prev + 1) % displayedPhotos.length)
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
