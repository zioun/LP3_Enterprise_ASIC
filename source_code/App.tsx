import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyPartner from './components/WhyPartner'
import MarketSupply from './components/MarketSupply'
import DeploymentModels from './components/DeploymentModels'
import CTABlock from './components/CTABlock'
import Newsletter from './components/Newsletter'
import Testimonials from './components/Testimonials'
import AsSeenAt from './components/AsSeenAt'
import FacilityTours from './components/FacilityTours'
import AboutUs from './components/AboutUs'
import YouTubeSection from './components/YouTubeSection'
import LatestInsights from './components/LatestInsights'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsHeaderVisible(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Header isVisible={isHeaderVisible} />
      <Hero />
      <WhyPartner />
      <MarketSupply />
      <DeploymentModels />
      <CTABlock />
      <Newsletter />
      <Testimonials />
      <AsSeenAt />
      <FacilityTours />
      <AboutUs />
      <YouTubeSection />
      <LatestInsights />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
