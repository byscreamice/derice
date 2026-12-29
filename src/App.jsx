import { useEffect, useRef, useState } from 'react'
import { initSmoothScroll } from './lib/smoothScroll.js'
import SceneCanvas from './components/SceneCanvas.jsx'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import PinnedWalkthrough from './components/PinnedWalkthrough.jsx'
import BentoShowcase from './components/BentoShowcase.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const scrollProgressRef = useRef(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const { destroy } = initSmoothScroll(reducedMotion)

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollProgressRef.current = max > 0 ? window.scrollY / max : 0
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      destroy()
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [reducedMotion])

  return (
    <div className="relative min-h-screen w-full bg-[#0B0C0E] text-[#F5F5F7]">
      <SceneCanvas
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />
      <Navbar />
      <main>
        <HeroSection reducedMotion={reducedMotion} />
        <PinnedWalkthrough reducedMotion={reducedMotion} />
        <BentoShowcase reducedMotion={reducedMotion} />
      </main>
      <Footer />
    </div>
  )
}
