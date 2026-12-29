import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import OurStorySection from './components/OurStorySection.jsx'
import FeatureCardsAndGallery from './components/FeatureCardsAndGallery.jsx'
import LiveWorldSection from './components/LiveWorldSection.jsx'
import OpeningHoursSection from './components/OpeningHoursSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#121210] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <OurStorySection />
        <FeatureCardsAndGallery />
        <LiveWorldSection />
        <OpeningHoursSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
