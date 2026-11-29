import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowUp, Sun, Moon, Music } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingControls: React.FC = () => {
  const { isPlaying, toggleAudio, showConsentPrompt, acceptMusic, declineMusic } = useAudio();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Audio Consent Banner on First Visit */}
      <AnimatePresence>
        {showConsentPrompt && (
          <motion.aside
            aria-label="Background music prompt"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 bg-royal-maroon text-ivory p-5 rounded-2xl shadow-royal border border-gold-champagne/40 backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-full bg-gold-champagne/20 text-gold-champagne shrink-0 mt-0.5">
                <Music className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-sm font-semibold tracking-wide text-gold-light">
                  {language === 'hi' ? 'मंगल रंग - रामायण (शुभ विवाह संगीत)' : 'Mangal Rang - Ramayana (Wedding Music)'}
                </h4>
                <p className="text-xs text-ivory/80 mt-1 leading-relaxed">
                  {t.common.musicConsent}
                </p>
                <div className="flex items-center gap-2 mt-3.5">
                  <button
                    onClick={acceptMusic}
                    className="px-3.5 py-1.5 bg-gold-champagne hover:bg-gold-light text-royal-maroon-dark text-xs font-semibold rounded-lg transition-colors shadow-sm cursor-pointer"
                  >
                    {t.common.enableAudio}
                  </button>
                  <button
                    onClick={declineMusic}
                    className="px-3 py-1.5 text-xs text-ivory/70 hover:text-ivory transition-colors cursor-pointer"
                  >
                    {t.common.dismiss}
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons (Bottom Right) */}
      <div className="fixed bottom-6 right-5 z-30 flex flex-col items-center gap-2.5">
        {/* Back to Top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              title={t.common.backToTop}
              aria-label={t.common.backToTop}
              className="w-10 h-10 rounded-full bg-royal-maroon dark:bg-royal-maroon-light text-gold-champagne hover:text-ivory shadow-lg flex items-center justify-center border border-gold-champagne/30 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Music Player Button */}
        <button
          onClick={toggleAudio}
          title={isPlaying ? t.common.pauseMusic : t.common.playMusic}
          aria-label={isPlaying ? t.common.pauseMusic : t.common.playMusic}
          className={`w-11 h-11 rounded-full shadow-royal flex items-center justify-center border transition-all hover:scale-110 active:scale-95 cursor-pointer ${
            isPlaying
              ? 'bg-gold-champagne text-royal-maroon-dark border-gold-light animate-pulse'
              : 'bg-royal-maroon dark:bg-royal-maroon-light text-gold-champagne border-gold-champagne/30'
          }`}
        >
          {isPlaying ? (
            <div className="flex items-center gap-0.5">
              <span className="w-1 h-3.5 bg-royal-maroon-dark animate-[bounce_1s_infinite_100ms] rounded-full" />
              <span className="w-1 h-4 bg-royal-maroon-dark animate-[bounce_1s_infinite_300ms] rounded-full" />
              <span className="w-1 h-2.5 bg-royal-maroon-dark animate-[bounce_1s_infinite_200ms] rounded-full" />
            </div>
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Floating Top Quick Bar (Theme & Language quick buttons if not in navbar) */}
    </>
  );
};
