import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import SareeCollectionGrid from './components/SareeCollectionGrid'
import WhyChooseUs from './components/WhyChooseUs'
import BrandStory from './components/BrandStory'
import Testimonials from './components/Testimonials'
import InstagramGallery from './components/InstagramGallery'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import CustomCursor from './components/CustomCursor'
import Archive from './pages/Archive'
import 'lenis/dist/lenis.css'
import './App.css'

// ScrollToTop component to reset scroll on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <>
    <Hero />
    <BrandStory />
    <Collections />
    <section className="relative z-10">
      <WhyChooseUs />
    </section>
    <SareeCollectionGrid limit={6} />
    <Testimonials />
    <InstagramGallery />
    <FAQ />
    <Contact />
  </>
);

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
    <Router>
      <ScrollToTop />
      <main className="bg-ivory selection:bg-secondary/30 selection:text-primary relative grainy-overlay">
        <PageLoader />
        <CustomCursor />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archive" element={<Archive />} />
        </Routes>
        
        <Footer />
      </main>
    </Router>
  )
}

export default App
