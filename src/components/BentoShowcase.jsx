import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'thai', label: 'Thai Kitchen' },
  { id: 'sushi', label: 'Sushi Bar' },
  { id: 'room', label: 'Dining Room' },
]

const GALLERY_ITEMS = [
  {
    src: './images/derice/hero-curry.jpg',
    title: 'Assorted Nigiri Platter',
    category: 'sushi',
    label: 'Sushi Bar',
  },
  {
    src: './images/derice/hero-sushi.jpg',
    title: 'Thai Red Curry',
    category: 'thai',
    label: 'Thai Kitchen',
  },
  {
    src: './images/derice/card-pad-thai.jpg',
    title: 'Shrimp Pad Thai',
    category: 'thai',
    label: 'Thai Kitchen',
  },
  {
    src: './images/derice/dish-salmon-sashimi.jpg',
    title: 'Salmon Sashimi',
    category: 'sushi',
    label: 'Sushi Bar',
  },
  {
    src: './images/derice/gallery-hero-green-curry.jpg',
    title: 'Thai Green Curry',
    category: 'thai',
    label: 'Thai Kitchen',
  },
  {
    src: './images/derice/interior-sushi-mural.jpg',
    title: 'Sushi Bar & Mural',
    category: 'room',
    label: 'Dining Room',
  },
  {
    src: './images/derice/dish-sushi-flatlay.jpg',
    title: 'Chef Roll Selection',
    category: 'sushi',
    label: 'Sushi Bar',
  },
  {
    src: './images/derice/gallery-panang-curry.jpg',
    title: 'Panang Curry',
    category: 'thai',
    label: 'Thai Kitchen',
  },
  {
    src: './images/derice/interior-booths.jpg',
    title: 'Evening Booth Seating',
    category: 'room',
    label: 'Dining Room',
  },
  {
    src: './images/derice/gallery-salmon-roll.jpg',
    title: 'Salmon Roll',
    category: 'sushi',
    label: 'Sushi Bar',
  },
  {
    src: './images/derice/gallery-tom-kha.jpg',
    title: 'Tom Kha Soup',
    category: 'thai',
    label: 'Thai Kitchen',
  },
  {
    src: './images/derice/interior-bar-counter.jpg',
    title: 'Bar & Lounge',
    category: 'room',
    label: 'Dining Room',
  },
]

export default function BentoShowcase({ reducedMotion }) {
  const [activeTab, setActiveTab] = useState('all')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const filtered =
    activeTab === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab)

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') {
        setLightboxIdx((p) => (p + 1) % filtered.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((p) => (p - 1 + filtered.length) % filtered.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, filtered.length])

  return (
    <section
      id="showcase"
      className="relative z-10 w-full border-t border-[#2D2A24] bg-[#121210] px-6 py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
              Gallery
            </h2>
            <p className="mt-3 max-w-[440px] text-[15px] leading-[1.65] text-[#C8C2B8]">
              Dishes and corners from our Johnston dining room. Select any photo to view
              it full size.
            </p>
          </div>

          {/* Clean Category Filter Tabs */}
          <div className="flex flex-wrap gap-6 border-b border-[#2D2A24]" role="tablist" aria-label="Gallery categories">
            {TABS.map((tab) => {
              const active = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setLightboxIdx(null)
                  }}
                  className={`relative pb-3 text-[14px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#EAA422]' : 'text-[#9A948B] hover:text-[#F5F3EF]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="gallery-tab-underline"
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EAA422]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative overflow-hidden rounded-sm bg-[#181714] text-left cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      reducedMotion
                        ? ''
                        : 'transition-transform duration-500 ease-out group-hover:scale-105'
                    }`}
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(12,12,10,0.86) 0%, rgba(12,12,10,0.35) 32%, rgba(12,12,10,0) 56%)',
                  }}
                />
                <div className="absolute right-0 bottom-0 left-0 p-5">
                  <span className="block text-[12px] text-[#E4C27D]">{item.label}</span>
                  <h3 className="mt-0.5 font-display text-[21px] font-medium uppercase tracking-[0.025em] text-[#F5F3EF]">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0C0A]/96 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close image"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-sm border border-[#2D2A24] bg-[#181714] text-[#F5F3EF] hover:border-[#EAA422] cursor-pointer"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p - 1 + filtered.length) % filtered.length)
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-6 flex h-11 w-11 items-center justify-center rounded-sm border border-[#2D2A24] bg-[#181714] text-[#F5F3EF] hover:border-[#EAA422] cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[86vh] max-w-[960px] flex-col items-center gap-3"
          >
            <img
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].title}
              className="max-h-[75vh] w-full rounded-sm object-contain"
            />
            <div className="flex w-full items-baseline justify-between gap-4 px-1">
              <p className="font-display text-[20px] font-medium uppercase tracking-[0.03em] text-[#F5F3EF]">
                {filtered[lightboxIdx].title}
              </p>
              <span className="text-[13px] text-[#9A948B] tabular-nums">
                {lightboxIdx + 1} / {filtered.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p + 1) % filtered.length)
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-6 flex h-11 w-11 items-center justify-center rounded-sm border border-[#2D2A24] bg-[#181714] text-[#F5F3EF] hover:border-[#EAA422] cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </section>
  )
}
