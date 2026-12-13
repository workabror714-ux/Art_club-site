import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';

export function Navbar({ t, lang, setLang, onOpenBooking }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'works', label: t.nav.works },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);
      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 sm:px-8">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="group flex items-center gap-2.5"
          >
            <img
              src="/artclub-mark.png"
              alt="ARTCLUB"
              className="h-7 w-auto object-contain drop-shadow-[0_0_16px_rgba(255,51,31,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-8"
            />
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-white sm:text-lg">
                {t.brand}
              </span>
              <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                {t.brandSub}
              </span>
            </div>
          </a>

          {/* Center Floating Glass Nav Pill */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0d0d10]/80 p-1.5 backdrop-blur-xl md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="crimson-glow-btn absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Red Menu Pill */}
          <div className="flex items-center gap-2.5">
            {/* Bilingual UZ / EN Switcher */}
            <div className="flex items-center rounded-full border border-white/10 bg-[#0d0d10]/85 p-1 backdrop-blur-xl">
              <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-zinc-400" />
              {['uz', 'en'].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`relative cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                    lang === code ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {lang === code && (
                    <motion.span
                      layoutId="langPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/15"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              ))}
            </div>

            {/* Menu Pill Button matching reference */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setMenuOpen(true)}
              className="crimson-glow-btn flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all"
            >
              <span>{t.nav.menu}</span>
              <Menu className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Animated Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#050506]/95 p-6 backdrop-blur-2xl sm:p-12"
          >
            <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between">
              <img src="/artclub-logo.png" alt="ARTCLUB" className="h-11 w-auto object-contain" />
              <button
                onClick={() => setMenuOpen(false)}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <span>{t.nav.close}</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-3">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => scrollTo(item.id)}
                  className="group flex cursor-pointer items-center justify-between border-b border-white/10 py-4 text-left"
                >
                  <span className="text-3xl font-bold tracking-tight text-zinc-200 transition-colors group-hover:text-[#ff331f] sm:text-5xl">
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-zinc-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff331f]" />
                </motion.button>
              ))}
            </div>

            <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">{t.about.leftCard.locationHighlight}</p>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="crimson-glow-btn cursor-pointer rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                {t.nav.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
