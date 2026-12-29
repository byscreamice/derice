import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import FeatureCardsAndGallery from './components/FeatureCardsAndGallery.jsx'
import OurStorySection from './components/OurStorySection.jsx'
import OpeningHoursSection from './components/OpeningHoursSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#121210] text-[#F5EFE6]">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureCardsAndGallery />
        <OurStorySection />
        <OpeningHoursSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
