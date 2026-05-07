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
import Contact from './components/Contact'
import PromoBanner from './components/PromoBanner'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'

import GlobalBackground from './components/GlobalBackground'
import Archive from './pages/Archive'
import 'lenis/dist/lenis.css'
import './App.css'

// ScrollToTop component to reset scroll on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    // Immediate native reset
    window.scrollTo(0, 0);
    
    // Force Lenis reset if available
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }

    // Delayed fallback for complex layout shifts
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
      if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
    }, 100);
    
    return () => clearTimeout(timeout);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <>
    <Hero />
    <BrandStory />
    <PromoBanner />
    <Collections />
    <section className="relative z-10">
      <WhyChooseUs />
    </section>
    <SareeCollectionGrid limit={6} />
    <Testimonials />
    <Contact />
  </>
);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      smoothTouch: true,
      touchMultiplier: 1.5,
      infinite: false,
    })

    // Expose lenis instance for global access (ScrollToTop)
    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy();
      window.lenis = null;
    }
  }, [])

  return (
    <Router>
      <div className="relative min-h-screen grainy-overlay">
        <ScrollToTop />
        <PageLoader />

        <Navbar />
        <GlobalBackground />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archive" element={<Archive />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App
