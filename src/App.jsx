import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import OurStoryAndRenders from './components/OurStoryAndRenders.jsx'
import MainSections from './components/MainSections.jsx'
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
    <div className="min-h-screen w-full bg-[#121210] text-white">
      <Navbar />
      <main>
        <HeroSection reducedMotion={reducedMotion} />
        <OurStoryAndRenders reducedMotion={reducedMotion} />
        <MainSections />
      </main>
      <Footer />
    </div>
  )
}
