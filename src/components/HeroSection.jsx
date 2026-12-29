import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

export default function HeroSection({ reducedMotion }) {
  const sectionRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 112,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power4.out',
        delay: 0.08,
      })
      gsap.from('.hero-fade', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.35,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  // Magnetic pointer response on primary CTA
  const onCtaMove = (e) => {
    if (reducedMotion || !ctaRef.current) return
    const rect = ctaRef.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22
    ctaRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
  }

  const onCtaLeave = () => {
    if (!ctaRef.current) return
    ctaRef.current.style.transform = 'translate3d(0, 0, 0)'
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen w-full items-center px-6 pt-28 pb-20 lg:px-12"
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start">
        <p className="hero-fade font-mono-label mb-6 text-[11px] uppercase tracking-[0.22em] text-[#92BADC]">
          Johnston, Iowa · Thai &amp; Japanese Cuisine
        </p>

        <h1 className="max-w-[780px] font-display text-[clamp(3.2rem,8.4vw,7.4rem)] leading-[0.94] font-bold text-[#F5F5F7]">
          <span className="block overflow-hidden">
            <span className="hero-line-inner block">Crafted Fire.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner block">Quiet Blade.</span>
          </span>
        </h1>

        <p className="hero-fade mt-8 max-w-[460px] text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.7] text-[#D1D5DB]">
          Hand-pressed sushi, aromatic Thai curries, and strong brewed Thai coffee
          served fresh in a calm, contemporary dining room.
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center gap-5">
          <a
            ref={ctaRef}
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={onCtaMove}
            onMouseLeave={onCtaLeave}
            className="inline-flex h-[54px] items-center gap-2.5 rounded-full bg-[#1B75BC] px-8 text-[14px] font-semibold text-white transition-[transform,background-color] duration-200 ease-out hover:bg-[#15629E]"
          >
            <span>Order Online</span>
            <ArrowUpRight size={17} strokeWidth={2} />
          </a>

          <a
            href="tel:+1-515-635-0682"
            className="inline-flex h-[54px] items-center rounded-full border border-white/60 bg-transparent px-8 text-[14px] font-medium text-[#F5F5F7] backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-black"
          >
            Call 515-635-0682
          </a>
        </div>
      </div>
    </section>
  )
}
