import { useEffect, useRef, useState } from 'react'
import SceneCanvas from './components/SceneCanvas.jsx'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import PinnedWalkthrough from './components/PinnedWalkthrough.jsx'
import MenuPreview from './components/MenuPreview.jsx'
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

  // Pure native scrolling progress — zero scroll-jacking or wheel locks
  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollProgressRef.current = max > 0 ? window.scrollY / max : 0
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full bg-[#121210] text-[#F5F5F7]">
      <SceneCanvas
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />
      <Navbar />
      <main>
        <HeroSection reducedMotion={reducedMotion} />
        <PinnedWalkthrough reducedMotion={reducedMotion} />
        <MenuPreview reducedMotion={reducedMotion} />
        <BentoShowcase reducedMotion={reducedMotion} />
      </main>
      <Footer />
    </div>
  )
}
