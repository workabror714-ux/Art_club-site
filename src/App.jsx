import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { translations } from './data/content';
import { CursorGlow } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WorksAndPlans } from './components/WorksAndPlans';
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
        <CursorGlow />

        <Navbar
          t={t}
          lang={lang}
          setLang={setLang}
          onOpenBooking={() => openBooking()}
        />

        <main>
          <Hero t={t} onOpenBooking={() => openBooking()} />
          <AboutSection t={t} onOpenBooking={() => openBooking()} />
          <ServicesSection t={t} onSelectTrack={(track) => openBooking(track)} />
          <WorksAndPlans t={t} onOpenBooking={(track) => openBooking(track)} />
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
