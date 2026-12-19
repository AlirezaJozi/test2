import { useCallback, useState } from 'react';
import About from './components/About';
import BackToTop from './components/BackToTop';
import Booking from './components/Booking';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Header from './components/Header';
import Hero from './components/Hero';
import ScrollProgress from './components/ScrollProgress';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import TrustMarquee from './components/TrustMarquee';
import WhyUs from './components/WhyUs';

export default function App() {
  const [preselect, setPreselect] = useState(null);

  const handleBook = useCallback((service) => {
    setPreselect({ title: service.title, at: Date.now() });
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 80);
  }, []);

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-coffee focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        رفتن به محتوای اصلی
      </a>

      <ScrollProgress />
      <Header />

      <main>
        <Hero />
        <TrustMarquee />
        <About />
        <Services onBook={handleBook} />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <Booking preselect={preselect} />
        <Faq />
      </main>

      <Footer />
      <BackToTop />
      <div className="noise-overlay" aria-hidden="true" />
    </>
  );
}
