import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import Bestsellers from './components/Bestsellers'
import SareeCollectionGrid from './components/SareeCollectionGrid'
import WhyChooseUs from './components/WhyChooseUs'
import BrandStory from './components/BrandStory'
import PromoBanner from './components/PromoBanner'
import Testimonials from './components/Testimonials'
import InstagramGallery from './components/InstagramGallery'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import CustomCursor from './components/CustomCursor'
import 'lenis/dist/lenis.css'
import './App.css'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      smoothTouch: true,
      touchMultiplier: 1.5,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <main className="bg-ivory selection:bg-secondary/30 selection:text-primary relative grainy-overlay">
      <PageLoader />
      <CustomCursor />
      <Navbar />
      
      <Hero />
      
      <Collections />
      
      <section className="relative z-10">
        <WhyChooseUs />
      </section>

      <BrandStory />
      
      <Bestsellers />
      
      <SareeCollectionGrid />
      
      <PromoBanner />
      
      <Testimonials />
      
      <InstagramGallery />
      
      <FAQ />
      
      <Contact />
      
      <Footer />
    </main>
  )
}

export default App
