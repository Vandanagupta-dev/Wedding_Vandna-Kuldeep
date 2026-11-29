import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Sun, Moon, Volume2, VolumeX, Heart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { weddingConfig } from '../../config/weddingConfig';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isPlaying, toggleAudio } = useAudio();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/invitation', label: t.nav.invitation },
    { to: '/our-story', label: t.nav.ourStory },
    { to: '/events', label: t.nav.events },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/rsvp', label: t.nav.rsvp },
    { to: '/location', label: t.nav.location },
    { to: '/guestbook', label: t.nav.guestbook },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-ivory/95 dark:bg-[#1f0710]/95 backdrop-blur-md shadow-royal py-2.5 border-b border-gold-champagne/30'
          : 'bg-gradient-to-b from-royal-maroon-dark/80 via-royal-maroon-dark/40 to-transparent py-4 text-ivory'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <Link
            to="/"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Aarav and Ananya Wedding Home"
          >
            <div
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${
                isScrolled
                  ? 'border-gold-champagne text-royal-maroon dark:text-gold-light bg-gold-champagne/10'
                  : 'border-gold-light text-gold-light bg-royal-maroon/40'
              }`}
            >
              <span className="font-serif font-bold text-xs tracking-wider">K&amp;V</span>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-script text-2xl sm:text-3xl font-normal leading-none transition-colors ${
                  isScrolled
                    ? 'text-royal-maroon dark:text-gold-light'
                    : 'text-ivory group-hover:text-gold-light'
                }`}
              >
                {weddingConfig.couple.groom.nickname} &amp; {weddingConfig.couple.bride.nickname}
              </span>
              <span
                className={`text-[10px] tracking-widest uppercase font-serif ${
                  isScrolled ? 'text-gold-dark dark:text-gold-champagne/80' : 'text-gold-light/90'
                }`}
              >
                {weddingConfig.general.hashtag}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider font-semibold transition-all relative ${
                    isActive
                      ? isScrolled
                        ? 'text-royal-maroon dark:text-gold-light bg-gold-champagne/20 font-bold'
                        : 'text-gold-light bg-white/10 font-bold'
                      : isScrolled
                      ? 'text-royal-maroon-dark/80 dark:text-ivory/80 hover:text-royal-maroon dark:hover:text-gold-light hover:bg-gold-champagne/10'
                      : 'text-ivory/90 hover:text-gold-light hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-3 right-3 h-[2px] bg-gold-champagne rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons (Language, Theme, Audio, RSVP Button) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              title={`Switch to ${language === 'en' ? 'Hindi (हिन्दी)' : 'English'}`}
              aria-label="Toggle Language"
              className={`px-2.5 py-1 rounded-full text-xs font-serif font-bold border transition-colors flex items-center gap-1 cursor-pointer ${
                isScrolled
                  ? 'border-gold-champagne/50 text-royal-maroon-dark dark:text-gold-light hover:bg-gold-champagne/15'
                  : 'border-gold-light/40 text-ivory hover:bg-white/10'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-gold-champagne" />
              <span>{language === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle Theme"
              className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                isScrolled
                  ? 'border-gold-champagne/50 text-royal-maroon-dark dark:text-gold-light hover:bg-gold-champagne/15'
                  : 'border-gold-light/40 text-ivory hover:bg-white/10'
              }`}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-gold-light" />}
            </button>

            {/* Quick Audio Toggle in Header */}
            <button
              onClick={toggleAudio}
              title={isPlaying ? t.common.pauseMusic : t.common.playMusic}
              aria-label="Toggle Background Music"
              className={`hidden sm:flex p-1.5 rounded-full border transition-colors cursor-pointer ${
                isPlaying
                  ? 'bg-gold-champagne/20 text-gold-dark dark:text-gold-light border-gold-champagne'
                  : isScrolled
                  ? 'border-gold-champagne/50 text-royal-maroon-dark dark:text-gold-light hover:bg-gold-champagne/15'
                  : 'border-gold-light/40 text-ivory hover:bg-white/10'
              }`}
            >
              {isPlaying ? <Volume2 className="w-4 h-4 animate-pulse text-gold-dark dark:text-gold-light" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* RSVP Header CTA */}
            <Link
              to="/rsvp"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold-champagne hover:bg-gold-light text-royal-maroon-dark text-xs font-serif font-bold uppercase tracking-wider transition-all shadow-sm hover:shadow hover:scale-105 active:scale-95"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>{t.nav.rsvp}</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg border transition-colors cursor-pointer ${
                isScrolled
                  ? 'border-gold-champagne/50 text-royal-maroon-dark dark:text-gold-light'
                  : 'border-gold-light/50 text-ivory'
              }`}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-ivory dark:bg-[#1a060d] border-b border-gold-champagne/30 shadow-2xl overflow-hidden"
          >
            <div className="px-5 pt-3 pb-6 space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block px-4 py-2.5 rounded-xl font-serif text-sm tracking-wide transition-colors ${
                      isActive
                        ? 'bg-royal-maroon text-gold-light font-bold shadow-sm'
                        : 'text-royal-maroon-dark dark:text-ivory hover:bg-gold-champagne/15'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-gold-champagne/20 flex items-center justify-between">
                <span className="text-xs font-serif text-royal-maroon/70 dark:text-gold-light/70 uppercase tracking-wider">
                  {weddingConfig.general.hashtag}
                </span>
                <Link
                  to="/rsvp"
                  className="px-5 py-2 rounded-full bg-gold-champagne text-royal-maroon-dark font-serif text-xs font-bold uppercase tracking-wider shadow"
                >
                  {t.nav.rsvp}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
