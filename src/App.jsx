import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { translations } from './data/content';
import { CursorGlow } from './components/MotionPrimitives';
import { Preloader } from './components/Preloader';
import { ParticleFieldCanvas } from './components/ParticleFieldCanvas';
import { SwimmingJellyfish } from './components/SwimmingJellyfish';
import { ScrollHud } from './components/ScrollHud';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { EditorialShowcase } from './components/EditorialShowcase';
import { PortfolioSection } from './components/PortfolioSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('artclub_lang') : null;
    return saved === 'en' || saved === 'uz' ? saved : 'uz';
  });
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState('');

  useEffect(() => {
    localStorage.setItem('artclub_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];

  const openBooking = (track = '') => {
    setSelectedTrack(typeof track === 'string' ? track : '');
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050506] text-white">
        <Preloader />
        <ParticleFieldCanvas />
        <SwimmingJellyfish />
        <CursorGlow />
        <ScrollHud />

        <Navbar
          t={t}
          lang={lang}
          setLang={setLang}
          onOpenBooking={() => openBooking()}
        />

        <main className="relative z-10">
          <Hero t={t} onOpenBooking={() => openBooking()} />
          <AboutSection t={t} onOpenBooking={() => openBooking()} />
          <ServicesSection t={t} onSelectTrack={(track) => openBooking(track)} />
          <EditorialShowcase t={t} />
          <PortfolioSection t={t} onOpenBooking={(track) => openBooking(track)} />
        </main>

        <Footer t={t} onOpenBooking={() => openBooking()} />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          t={t}
          defaultTrack={selectedTrack}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
