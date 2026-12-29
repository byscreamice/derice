import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

const FEATURE_CARDS = [
  {
    eyebrow: '01 / CULINARY CRAFT',
    title: 'Tasting Menu',
    description:
      'Fragrant Thai curries, wok-fired noodles, and hand-pressed Japanese sushi crafted fresh to order.',
    cta: 'See Our Menu >',
    href: '#menu',
    delayTag: '0ms',
    variant: 'blue',
  },
  {
    eyebrow: '02 / DINING SERVICE',
    title: 'Restaurant Hours',
    description:
      'Join us for weekday lunch and dinner service, or linger over weekend dining in Johnston.',
    cta: 'See Hours >',
    href: '#hours',
    delayTag: '+40ms',
    variant: 'white',
  },
  {
    eyebrow: '03 / JOHNSTON, IOWA',
    title: 'Our Location',
    description:
      '8460 Birchwood Ct, Suie#100 — easy parking, warm hospitality, and takeout ready to go.',
    cta: 'Contact Us >',
    href: '#contact',
    delayTag: '+80ms',
    variant: 'blue',
  },
]

const GALLERY_ITEMS = [
  {
    title: 'Charred Shrimp Pad Thai',
    category: 'Thai Wok',
    image: './images/gallery-pad-thai.jpg',
    alt: 'Pad Thai with charred jumbo shrimp, crushed peanuts, and lime on dark stoneware',
  },
  {
    title: 'Omakase Sashimi & Maki',
    category: 'Sushi Bar',
    image: './images/gallery-sushi.jpg',
    alt: 'Assorted sashimi and maki rolls served on dark slate with wasabi and ginger',
  },
  {
    title: 'Signature Red Curry & Rolls',
    category: 'Chef Pairing',
    image: './images/hero-3d-food.jpg',
    alt: 'Steaming Thai red curry paired with salmon nigiri and dragon roll',
  },
  {
    title: 'Swirled Iced Thai Tea',
    category: 'Beverages',
    image: './images/story-thai-tea.jpg',
    alt: 'Tall crystal glass of iced Thai tea with swirling condensed milk',
  },
  {
    title: 'Aromatic Thai Red Curry',
    category: 'Signature Curry',
    image: './images/gallery-curry-alt.jpg',
    alt: 'Rich Thai red curry garnished with fresh herbs and chili',
  },
  {
    title: 'House Special Dragon Roll',
    category: 'Sushi Bar',
    image: './images/gallery-sushi.jpg',
    alt: 'Freshly sliced dragon roll and nigiri assortment on slate',
  },
  {
    title: 'Wok-Fired Tamarind Noodles',
    category: 'Thai Wok',
    image: './images/gallery-pad-thai.jpg',
    alt: 'Wok-fired rice noodles tossed with tamarind glaze and peanuts',
  },
  {
    title: 'Strong Brewed Thai Coffee',
    category: 'Beverages',
    image: './images/story-thai-tea.jpg',
    alt: 'House-brewed Thai beverage layered over crystal-clear ice',
  },
  {
    title: 'Basil & Chili Curry Bowl',
    category: 'Signature Curry',
    image: './images/hero-3d-food.jpg',
    alt: 'Ceramic bowl of aromatic Thai curry with basil leaves',
  },
  {
    title: 'Evening Omakase Selection',
    category: 'Sushi Bar',
    image: './images/gallery-curry-alt.jpg',
    alt: 'Curated dinner pairing from the Thai kitchen and sushi bar',
  },
]

export default function FeatureCardsAndGallery() {
  const galleryRef = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  })

  // Smooth horizontal momentum scrubbing linked to vertical scroll
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['2%', '-18%']
  )

  useEffect(() => {
    function handleKeyDown(e) {
      if (selectedIndex === null) return
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        )
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex])

  return (
    <>
      {/* Quick Feature Cards Row (#1B75BC / #FFFFFF / #1B75BC) */}
      <section
        id="menu"
        className="w-full border-t border-[#2C2A25] bg-[#121210] px-6 py-12 lg:px-16 lg:pb-20"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURE_CARDS.map((card, idx) => {
            const isBlue = card.variant === 'blue'
            return (
              <motion.a
                key={card.title}
                href={card.href}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`group flex flex-col justify-between gap-8 rounded-[4px] border border-[#8892A1] p-9 shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-colors duration-200 ${
                  isBlue
                    ? 'bg-[#1B75BC] text-white'
                    : 'bg-white text-black'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <span
                    className={`text-[11px] font-medium tracking-[0.2em] ${
                      isBlue ? 'text-[#F9D371]' : 'text-[#1B75BC]'
                    }`}
                  >
                    {card.eyebrow}
                  </span>
                  <h3 className="font-display text-[34px] leading-[1.12] font-medium tracking-[-0.01em]">
                    {card.title}
                  </h3>
                  <p
                    className={`text-[15px] leading-[24px] ${
                      isBlue ? 'text-[#E6F0F9]' : 'text-[#484D56]'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                <div
                  className={`flex items-center justify-between border-t pt-5 ${
                    isBlue ? 'border-[#92BADC]' : 'border-[#D5DCE2]'
                  }`}
                >
                  <span
                    className={`text-[13px] font-semibold tracking-[0.1em] transition-transform duration-200 group-hover:translate-x-1 ${
                      isBlue ? 'text-white' : 'text-[#1B75BC]'
                    }`}
                  >
                    {card.cta}
                  </span>
                  <span
                    className={`text-[11px] ${
                      isBlue ? 'text-[#D6E8F7]' : 'text-[#484D56]'
                    }`}
                  >
                    {card.delayTag}
                  </span>
                </div>
              </motion.a>
            )
          })}
        </div>
      </section>

      {/* Horizontal 10-Photo Momentum Gallery Strip */}
      <section
        id="gallery"
        ref={galleryRef}
        className="w-full overflow-hidden border-t border-[#2C2A25] bg-[#121210] pt-16 pb-24"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-6 pb-10 sm:flex-row sm:items-end lg:px-16">
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] font-medium tracking-[0.22em] text-[#EAA422]">
              PHOTO GALLERY · 10 DISHES
            </span>
            <h2 className="font-display text-[40px] leading-[1.08] font-normal tracking-[-0.01em] text-[#F5EFE6] sm:text-[48px]">
              From the Wok &amp; Sushi Bar
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[12px] tracking-[0.06em] text-[#B5ADA0]">
              Click any dish to zoom in lightbox
            </span>
            <div className="flex h-8 items-center rounded-full border border-[#2C2A25] bg-[#1A1916] px-3.5 text-[11px] font-semibold tracking-[0.14em] text-[#EAA422]">
              01 — 10
            </div>
          </div>
        </div>

        {/* Scrollable & Momentum-Scrubbed Track */}
        <div className="w-full overflow-x-auto no-scrollbar">
          <motion.div
            style={{ x: trackX }}
            className="flex w-max items-start gap-6 px-6 lg:px-16 will-change-transform"
          >
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={`${item.title}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group flex w-[280px] shrink-0 flex-col gap-3.5 text-left sm:w-[320px] cursor-pointer ${
                  idx % 2 === 1 ? 'pt-7' : ''
                }`}
              >
                <div className="relative h-[340px] w-full overflow-hidden rounded-[4px] border border-[#2C2A25] bg-[#1A1916] sm:h-[380px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/30">
                    <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full border border-[#EAA422] bg-[#121210]/85 text-[#EAA422] opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                      <ZoomIn size={18} />
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[22px] font-medium text-[#F5EFE6]">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-[11px] font-medium tracking-[0.12em] text-[#B5ADA0]">
                    {String(idx + 1).padStart(2, '0')} / 10
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        </div>

        {/* Progress Bar Indicator */}
        <div className="mx-auto mt-10 flex max-w-[1440px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-16">
          <div className="relative h-[2px] w-full max-w-[320px] bg-[#2C2A25]">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-[#EAA422]"
            />
          </div>
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#8A8275]">
            MOMENTUM SCROLL STRIP · 10 PHOTOS · LIGHTBOX ENABLED
          </span>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY_ITEMS[selectedIndex].title}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#2C2A25] bg-[#1A1916] text-white transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex(
                  (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                )
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#2C2A25] bg-[#1A1916] text-white transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[4px] border border-[#2C2A25] bg-[#1A1916]"
            >
              <img
                src={GALLERY_ITEMS[selectedIndex].image}
                alt={GALLERY_ITEMS[selectedIndex].alt}
                className="max-h-[70vh] w-full object-contain bg-[#121210]"
              />
              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.2em] text-[#EAA422]">
                    {GALLERY_ITEMS[selectedIndex].category.toUpperCase()}
                  </p>
                  <h3 className="font-display text-[26px] text-[#F5EFE6]">
                    {GALLERY_ITEMS[selectedIndex].title}
                  </h3>
                </div>
                <span className="text-[12px] font-medium tracking-[0.14em] text-[#B5ADA0]">
                  {String(selectedIndex + 1).padStart(2, '0')} / 10
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#2C2A25] bg-[#1A1916] text-white transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
