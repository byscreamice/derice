import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

const CHAPTERS = [
  {
    index: '01',
    title: 'Aromatic Thai Craft',
    description:
      'Our restaurant is designed for guests who want delicious Thai and Japanese dishes with an inviting, lively vibe and attentive, friendly service.',
    image: './images/derice/card-pad-thai.jpg',
    alt: 'Shrimp Pad Thai with bean sprouts and lime wedges',
    caption: 'Shrimp Pad Thai',
  },
  {
    index: '02',
    title: 'Precision Sushi Bar',
    description:
      'Every dish is made with fresh, high-quality Thai and Japanese ingredients — from hand-pressed nigiri and salmon sashimi to house specialty rolls.',
    image: './images/derice/dish-salmon-sashimi.jpg',
    alt: 'Fresh salmon sashimi served over shredded daikon',
    caption: 'Fresh Salmon Sashimi',
  },
  {
    index: '03',
    title: 'Warm Dining & Drinks',
    description:
      'Prepared by experienced chefs alongside refreshing, warm, and exotic beverages — including our signature strong Thai coffee and sweet iced Thai tea.',
    image: './images/derice/interior-sushi-mural.jpg',
    alt: 'De Rice sushi bar counter beneath the Japanese mural',
    caption: 'Sushi Bar · Johnston, Iowa',
  },
]

function ChapterRow({ chapter, index, reducedMotion }) {
  const reversed = index % 2 === 1

  return (
    <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
      {/* Real Food Photo with crisp pop-up reveal */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE }}
        className={`overflow-hidden rounded-[4px] border border-[#2C2A25] bg-[#181815] shadow-[0_20px_52px_rgba(0,0,0,0.45)] lg:col-span-7 will-change-transform ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={chapter.image}
            alt={chapter.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
          />
        </div>
      </motion.div>

      {/* Solid Architectural Copy Card */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.58, delay: 0.08, ease: EASE }}
        className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div className="rounded-[4px] border border-[#2C2A25] border-l-2 border-l-[#1B75BC] bg-[#181815] p-8 sm:p-10">
          <span className="font-display text-[13px] font-semibold uppercase tracking-[0.22em] text-[#92BADC]">
            {chapter.index}
          </span>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.06] font-semibold uppercase tracking-[0.03em] text-white">
            {chapter.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#D1D5DB]">
            {chapter.description}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default function PinnedWalkthrough({ reducedMotion }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  })

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-[#24231F] bg-[#151512] px-6 py-12 lg:px-16"
    >
      {/* Left-edge 2px vertical gold chapter progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-20 hidden lg:block h-0"
      >
        <div className="-ml-8 mt-[26vh] h-[48vh] w-[2px] bg-white/10">
          <motion.div
            style={{ scaleY: reducedMotion ? 1 : railScaleY, transformOrigin: 'top' }}
            className="h-full w-full bg-[#EAA422]"
          />
        </div>
      </div>

      {CHAPTERS.map((ch, idx) => (
        <ChapterRow
          key={ch.index}
          chapter={ch}
          index={idx}
          reducedMotion={reducedMotion}
        />
      ))}
    </section>
  )
}
