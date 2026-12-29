import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const CHAPTERS = [
  {
    index: '01',
    title: 'Aromatic Thai Craft',
    description:
      'Our beautiful restaurant has been specially designed for those who want to enjoy delicious Thai and Japanese dishes, with a buzzy vibe. Our services are friendly and top notch.',
    image: './images/derice/hero-sushi.jpg',
    alt: 'Thai red curry with fresh herbs and pea eggplants',
  },
  {
    index: '02',
    title: 'Precision Sushi Bar',
    description:
      'Besides, our food is made with only the freshest and best quality Thai and Japanese ingredients, which add some extra aroma to the satisfaction of all our guests.',
    image: './images/derice/hero-curry.jpg',
    alt: 'Assorted nigiri sushi platter on wooden board',
  },
  {
    index: '03',
    title: 'Bold Brewed Balance',
    description:
      'All of our food is prepared by experienced chefs who are experts in cooking the tastiest Thai and Japanese dishes. Our drink options also include strong Thai coffee and delicious Thai tea.',
    image: './images/derice/interior-sushi-mural.jpg',
    alt: 'De Rice sushi bar counter and Japanese mural',
  },
]

function ChapterBand({ chapter, reducedMotion }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Depth-layered 0.88x parallax on background photography
  const imgY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : ['-6%', '6%'])

  return (
    <div
      ref={ref}
      className="relative flex min-h-[72vh] w-full items-center overflow-hidden px-6 py-20 lg:px-16"
    >
      <motion.img
        src={chapter.image}
        alt={chapter.alt}
        loading="lazy"
        style={{ y: imgY, scale: 1.12 }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121210]/95 via-[#121210]/80 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] pl-6 lg:pl-12">
        <div className="w-full max-w-[480px] rounded-[4px] border border-[#2C2A25] border-l-2 border-l-[#1B75BC] bg-[#181815] p-8 shadow-[0_18px_40px_rgba(0,0,0,0.4)] sm:p-10">
          <span className="font-display text-[13px] font-semibold uppercase tracking-[0.22em] text-[#92BADC]">
            {chapter.index}
          </span>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.04] font-semibold uppercase tracking-[0.03em] text-[#F5F5F7]">
            {chapter.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#D1D5DB]">
            {chapter.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function PinnedWalkthrough({ reducedMotion }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  })

  // Vertical 2px gold progress rail filling via scaleY
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  // Crossfade ambient radial lighting layers per chapter (opacity only)
  const amberOpacity = useTransform(scrollYProgress, [0, 0.35, 0.5], [0.22, 0.22, 0])
  const slateOpacity = useTransform(scrollYProgress, [0.28, 0.5, 0.72], [0, 0.24, 0])
  const caramelOpacity = useTransform(scrollYProgress, [0.62, 0.85, 1], [0, 0.26, 0.14])

  return (
    <section id="story" ref={sectionRef} className="relative z-10 w-full">
      {/* Scroll-linked ambient radial lighting shift (opacity only) */}
      <motion.div
        aria-hidden="true"
        style={{
          opacity: amberOpacity,
          background: 'radial-gradient(ellipse 65% 60% at 72% 45%, #D97724, transparent 70%)',
        }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <motion.div
        aria-hidden="true"
        style={{
          opacity: slateOpacity,
          background: 'radial-gradient(ellipse 65% 60% at 72% 45%, #4A749C, transparent 70%)',
        }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <motion.div
        aria-hidden="true"
        style={{
          opacity: caramelOpacity,
          background: 'radial-gradient(ellipse 65% 60% at 72% 45%, #8B4513, transparent 70%)',
        }}
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Left-edge 2px vertical gold chapter progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-20 hidden lg:block h-0"
      >
        <div className="ml-6 mt-[25vh] h-[50vh] w-[2px] bg-white/10">
          <motion.div
            style={{ scaleY: reducedMotion ? 1 : railScaleY, transformOrigin: 'top' }}
            className="h-full w-full bg-[#D4A24C]"
          />
        </div>
      </div>

      {/* Native-scrolling 3 Chapters — zero scroll-jacking */}
      {CHAPTERS.map((ch) => (
        <ChapterBand key={ch.index} chapter={ch} reducedMotion={reducedMotion} />
      ))}
    </section>
  )
}
