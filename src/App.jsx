import { useState, useEffect, Suspense, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import OurStorySection from './components/OurStorySection.jsx'
import { FeatureCardsSection, GallerySection } from './components/FeatureCardsAndGallery.jsx'
import OpeningHoursSection from './components/OpeningHoursSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

const ThreeShowcase = lazy(() => import('./components/ThreeShowcase.jsx'))

const VALID_TABS = new Set(['overview', 'kitchen-3d', 'gallery', 'visit'])

function readHashTab() {
  if (typeof window === 'undefined') return 'overview'
  const hash = window.location.hash.replace('#', '')
  return VALID_TABS.has(hash) ? hash : 'overview'
}

export default function App() {
  const [activeTab, setActiveTab] = useState(readHashTab)

  useEffect(() => {
    const onHashChange = () => setActiveTab(readHashTab())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', tabId === 'overview' ? '#overview' : `#${tabId}`)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#121210] text-white">
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <HeroSection onOpen3D={() => handleTabChange('kitchen-3d')} />
              <OurStorySection />
              <FeatureCardsSection onTabChange={handleTabChange} />
            </motion.div>
          )}

          {activeTab === 'kitchen-3d' && (
            <motion.div
              key="kitchen-3d"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <Suspense
                fallback={
                  <div className="flex min-h-[60vh] items-center justify-center bg-[#121210] font-display text-[18px] uppercase tracking-[0.16em] text-[#B5ADA0]">
                    Loading 3D Kitchen...
                  </div>
                }
              >
                <ThreeShowcase />
              </Suspense>
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <GallerySection />
            </motion.div>
          )}

          {activeTab === 'visit' && (
            <motion.div
              key="visit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <OpeningHoursSection />
              <ContactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onTabChange={handleTabChange} />
    </div>
  )
}
