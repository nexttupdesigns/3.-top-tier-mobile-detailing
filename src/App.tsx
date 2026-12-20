import { useCallback, useState } from 'react';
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
