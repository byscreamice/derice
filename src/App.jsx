import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import PinnedWalkthrough from './components/PinnedWalkthrough.jsx'
import MenuPreview from './components/MenuPreview.jsx'
import BentoShowcase from './components/BentoShowcase.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="min-h-screen w-full bg-[#121210] text-[#F5F5F7]">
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
