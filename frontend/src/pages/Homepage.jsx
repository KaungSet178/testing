import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import CtaSection from '../components/CtaSection'

export default function Homepage() {
  return (
    <div className="font-body-md text-body-md">
      <Navbar />
      <main className="pt-20">
        <HeroSection />
        <FeaturesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
