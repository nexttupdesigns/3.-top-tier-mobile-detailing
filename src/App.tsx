import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { WhyChoose } from './components/WhyChoose';
import { GoogleReviews } from './components/GoogleReviews';
import { About } from './components/About';
import { ServiceArea } from './components/ServiceArea';
import { Booking } from './components/Booking';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [serviceRequest, setServiceRequest] = useState<{ name: string; id: number } | null>(null);

  // Links from the Reviews page arrive as /#services, /#booking, etc. The browser tries to jump
  // before React has rendered the home sections, so scroll to the requested section once it exists.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    if (hash === '#top') {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let tries = 0;
    const scrollToHash = () => {
      const target = document.getElementById(id);
      if (target) {
        // 'instant' ignores the page's smooth scroll-behavior so arrivals jump straight to the section.
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        return;
      }
      if (tries < 20) {
        tries += 1;
        frame = window.requestAnimationFrame(scrollToHash);
      }
    };
    frame = window.requestAnimationFrame(scrollToHash);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleBookService = useCallback((name: string) => {
    setServiceRequest({ name, id: Date.now() });
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }, 80);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Services onBook={handleBookService} />
        <Gallery />
        <WhyChoose />
        <GoogleReviews />
        <About />
        <ServiceArea />
        <Booking serviceRequest={serviceRequest} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
