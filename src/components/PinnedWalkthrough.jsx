import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    index: '01',
    title: 'Aromatic Thai Craft',
    description:
      'Small-batch red, green, and panang curries simmered with coconut milk, galangal, Thai basil, and crisp garden heat.',
    spec: 'WOK & CURRY KITCHEN',
  },
  {
    index: '02',
    title: 'Precision Sushi Bar',
    description:
      'Daily-selected salmon, tuna, and seasonal sashimi shaped cleanly over warm seasoned rice with house-crafted sauces.',
    spec: 'NIGIRI · SASHIMI · MAKI',
  },
  {
    index: '03',
    title: 'Bold Brewed Balance',
    description:
      'Strong Thai coffee and layered iced Thai tea paired with attentive hospitality for dine-in evenings or effortless takeout.',
    spec: 'JOHNSTON · SUITE #100',
  },
]

export default function PinnedWalkthrough({ reducedMotion }) {
  const wrapRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(2, Math.floor(self.progress * 3))
          setActiveIndex(idx)
        },
      })
    }, wrapRef)
    return () => ctx.revert()
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <section
        id="walkthrough"
        className="relative z-10 w-full px-6 py-24 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.index}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl"
            >
              <span className="font-mono-label text-[11px] tracking-[0.2em] text-[#1B75BC]">
                {step.index} / {step.spec}
              </span>
              <h2 className="mt-4 font-display text-[28px] font-semibold text-[#121210]">
                {step.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#484D56]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    )
  }

  const current = STEPS[activeIndex]

  return (
    <section
      id="walkthrough"
      ref={wrapRef}
      className="relative z-10 h-[250vh] w-full"
    >
      <div className="sticky top-0 flex h-screen w-full items-center px-6 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          {/* Active Glassmorphic Callout in OG Cream/Blue/Gold theme */}
          <div className="w-full max-w-[440px] rounded-2xl border border-[#D5DCE2]/80 bg-[#F4F2EE]/88 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-10">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#1B75BC]">
              {current.index} / {current.spec}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.06] font-semibold text-[#121210]">
              {current.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#2F2E2E]">
              {current.description}
            </p>
          </div>

          {/* Synchronized Step Selector Progress */}
          <div className="flex flex-row gap-3 lg:flex-col lg:items-end">
            {STEPS.map((step, i) => {
              const active = i === activeIndex
              return (
                <div
                  key={step.index}
                  className={`flex items-center gap-3 rounded-full border px-4 py-2 transition-all duration-300 backdrop-blur-md ${
                    active
                      ? 'border-[#EAA422] bg-[#EAA422] text-white'
                      : 'border-white/20 bg-white/[0.06] text-[#D1D5DB]'
                  }`}
                >
                  <span className="font-mono-label text-[11px]">{step.index}</span>
                  <span className="hidden sm:inline text-[12px] font-medium">
                    {step.title}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
