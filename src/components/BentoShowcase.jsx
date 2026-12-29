import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SHOWCASE_ITEMS = [
  {
    src: './images/derice/hero-curry.jpg',
    title: 'Assorted Nigiri Platter',
    meta: 'SUSHI BAR',
    span: 'lg:col-span-7 lg:row-span-2',
    aspect: 'aspect-[16/10] lg:aspect-auto lg:h-full',
  },
  {
    src: './images/derice/hero-sushi.jpg',
    title: 'Thai Red Curry',
    meta: 'CURRY KITCHEN',
    span: 'lg:col-span-5',
    aspect: 'aspect-[16/10]',
  },
  {
    src: './images/derice/card-pad-thai.jpg',
    title: 'Shrimp Pad Thai',
    meta: 'WOK NOODLES',
    span: 'lg:col-span-5',
    aspect: 'aspect-[16/10]',
  },
  {
    src: './images/derice/dish-salmon-sashimi.jpg',
    title: 'Salmon Sashimi',
    meta: 'SASHIMI',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: './images/derice/gallery-hero-green-curry.jpg',
    title: 'Thai Green Curry',
    meta: 'CURRY KITCHEN',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: './images/derice/interior-sushi-mural.jpg',
    title: 'Sushi Bar & Mural',
    meta: 'DINING ROOM',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: './images/derice/dish-sushi-flatlay.jpg',
    title: 'Chef Roll Selection',
    meta: 'MAKI ROLLS',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    src: './images/derice/interior-booths.jpg',
    title: 'Evening Booth Seating',
    meta: 'INTERIOR',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
]

export default function BentoShowcase({ reducedMotion }) {
  const gridRef = useRef(null)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.bento-item', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, gridRef)
    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') {
        setLightboxIdx((p) => (p + 1) % SHOWCASE_ITEMS.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((p) => (p - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx])

  // Cursor-tracking border glow + subtle 3D hover tilt
  const handleMove = (e) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    if (!reducedMotion) {
      const rx = ((y / rect.height) - 0.5) * -5
      const ry = ((x / rect.width) - 0.5) * 5
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`
    }
  }

  const handleLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <section
      id="showcase"
      className="relative z-10 w-full bg-[#121210] px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#EAA422]">
              Showcase
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1] font-bold text-[#F5F5F7]">
              From Wok to Slate
            </h2>
          </div>
          <p className="max-w-[380px] text-[14px] leading-[1.65] text-[#9CA3AF]">
            Real plates and quiet corners from our Johnston dining room. Select any
            frame to inspect closely.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          {SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className={`bento-card bento-item group overflow-hidden rounded-2xl text-left cursor-pointer ${item.span}`}
            >
              <div className={`relative w-full overflow-hidden ${item.aspect} min-h-[240px]`}>
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.48) 34%, rgba(0,0,0,0) 58%)',
                  }}
                />
                <div className="absolute right-0 bottom-0 left-0 p-6">
                  <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.2em] text-[#92BADC]">
                    {item.meta}
                  </span>
                  <h3 className="mt-1 font-display text-[22px] font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Lightbox */}
      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C0E]/92 p-6 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={SHOWCASE_ITEMS[lightboxIdx].title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close image"
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] hover:border-[#1B75BC] cursor-pointer"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length)
            }}
            aria-label="Previous image"
            className="absolute left-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] hover:border-[#1B75BC] cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[86vh] max-w-[960px] flex-col items-center gap-4"
          >
            <img
              src={SHOWCASE_ITEMS[lightboxIdx].src}
              alt={SHOWCASE_ITEMS[lightboxIdx].title}
              className="max-h-[76vh] w-full rounded-xl border border-white/10 object-contain"
            />
            <p className="font-display text-[22px] font-semibold text-[#F5F5F7]">
              {SHOWCASE_ITEMS[lightboxIdx].title}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIdx((p) => (p + 1) % SHOWCASE_ITEMS.length)
            }}
            aria-label="Next image"
            className="absolute right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7] hover:border-[#1B75BC] cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </section>
  )
}
