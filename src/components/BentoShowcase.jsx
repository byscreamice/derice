import { useEffect, useRef, useState } from 'react'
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
  const tabRefs = useRef({})
  const triggerRef = useRef(null)
  const closeBtnRef = useRef(null)
  const modalRef = useRef(null)

  const filtered =
    activeTab === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab)

  const closeLightbox = () => {
    setLightboxIdx(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  useEffect(() => {
    if (lightboxIdx === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeLightbox()
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((p) => (p + 1) % filtered.length)
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((p) => (p - 1 + filtered.length) % filtered.length)
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll('button')
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIdx, filtered.length])

  const handleTabKeyDown = (e, index) => {
    const lastIndex = TABS.length - 1
    let nextIndex = null
    if (e.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1
    else if (e.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = lastIndex

    if (nextIndex !== null) {
      e.preventDefault()
      const nextTab = TABS[nextIndex]
      setActiveTab(nextTab.id)
      setLightboxIdx(null)
      tabRefs.current[nextTab.id]?.focus()
    }
  }

  return (
    <section
      id="showcase"
      className="relative z-10 w-full border-t border-[#2C2923] bg-[#181714] py-20 lg:py-28"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
              Gallery
            </h2>
            <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-[#C8C2B8]">
              Dishes and corners from our Johnston dining room. Select any photo to view
              it full size.
            </p>
          </div>

          {/* Clean Category Filter Tabs */}
          <div
            className="no-scrollbar flex gap-6 overflow-x-auto border-b border-[#2C2923]"
            role="tablist"
            aria-label="Gallery categories"
          >
            {TABS.map((tab, index) => {
              const active = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  id={`gallery-tab-${tab.id}`}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el
                  }}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls="gallery-panel"
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setLightboxIdx(null)
                  }}
                  className={`relative shrink-0 pb-3 text-[14px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#EAA422]' : 'text-[#C8C2B8] hover:text-[#F5F3EF]'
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

        <div id="gallery-panel" role="tabpanel" aria-labelledby={`gallery-tab-${activeTab}`}>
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
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget
                    setLightboxIdx(idx)
                  }}
                  className="group relative overflow-hidden rounded-[4px] border border-[#2C2923] bg-[#121210] text-left transition-colors hover:border-[#EAA422]/70 cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className={`h-full w-full object-cover ${
                        reducedMotion
                          ? ''
                          : 'transition-transform duration-300 ease-out group-hover:scale-105'
                      }`}
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(12,12,10,0.88) 0%, rgba(12,12,10,0.36) 32%, rgba(12,12,10,0) 58%)',
                    }}
                  />
                  <div className="absolute right-0 bottom-0 left-0 p-5">
                    <span className="block text-[12px] font-medium text-[#EAA422]">
                      {item.label}
                    </span>
                    <h3 className="mt-0.5 font-display text-[21px] font-medium uppercase tracking-[0.025em] text-[#F5F3EF]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Focus-Managed Lightbox */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          ref={modalRef}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0C0A]/96 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close image"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#3E3A32] bg-[#181714] text-[#F5F3EF] transition-colors hover:border-[#EAA422] cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p - 1 + filtered.length) % filtered.length)
            }}
            aria-label="Previous image"
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#3E3A32] bg-[#181714] text-[#F5F3EF] transition-colors hover:border-[#EAA422] sm:left-6 cursor-pointer"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[86vh] max-w-[960px] flex-col items-center gap-3"
          >
            <img
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].title}
              className="max-h-[75vh] w-full rounded-[4px] object-contain"
            />
            <div className="flex w-full items-baseline justify-between gap-4 px-1">
              <p className="font-display text-[20px] font-medium uppercase tracking-[0.03em] text-[#F5F3EF]">
                {filtered[lightboxIdx].title}
              </p>
              <span className="text-[13px] text-[#C8C2B8] tabular-nums">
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
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#3E3A32] bg-[#181714] text-[#F5F3EF] transition-colors hover:border-[#EAA422] sm:right-6 cursor-pointer"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
