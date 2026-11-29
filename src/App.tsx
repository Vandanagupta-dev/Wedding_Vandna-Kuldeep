import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AudioProvider } from './context/AudioContext';
import { Layout } from './components/layout/Layout';
import { GaneshaMotif } from './components/common/Motifs';
import { weddingConfig } from './config/weddingConfig';

// Pages
import { Home } from './pages/Home';
import { Invitation } from './pages/Invitation';
import { OurStory } from './pages/OurStory';
import { Events } from './pages/Events';
import { Gallery } from './pages/Gallery';
import { RSVP } from './pages/RSVP';
import { Location } from './pages/Location';
import { Guestbook } from './pages/Guestbook';
import { NotFound } from './pages/NotFound';
import { AnimatePresence, motion } from 'framer-motion';

// Page Transition Animator Component
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/invitation" element={<Invitation />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/rsvp" element={<RSVP />} />
          <Route path="/location" element={<Location />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

// SEO Head Component
const SEOHead: React.FC = () => {
  const { text } = useLanguage();

  return (
    <Helmet>
      <title>{text(weddingConfig.general.title)}</title>
      <meta name="description" content="Wedding Celebration of Kuldeep & Vandana in Fazilnagar, Kushinagar, Uttar Pradesh." />
      <meta property="og:title" content={`${weddingConfig.couple.groom.nickname} & ${weddingConfig.couple.bride.nickname} - Wedding Invitation`} />
      <meta property="og:description" content="Together with their families, Kuldeep & Vandana joyfully invite you to celebrate the beginning of their forever on Tuesday, 9th March 2027 in Fazilnagar, Kushinagar." />
      <meta property="og:image" content={weddingConfig.couple.coupleHeroPhoto} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
};

// Initial Royal Loading Screen
const RoyalLoader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-[#1a060d] text-ivory flex flex-col items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center"
      >
        <GaneshaMotif className="w-20 h-20 text-gold-champagne mb-4 animate-pulse" />
        <p className="font-hindi text-gold-light text-base tracking-widest">
          ॥ श्री गणेशाय नमः ॥
        </p>
        <h1 className="font-script text-4xl sm:text-5xl text-gold-champagne mt-3">
          Kuldeep &amp; Vandana
        </h1>
        <p className="font-serif text-xs uppercase tracking-[0.3em] text-ivory/70 mt-2">
          The Royal Wedding
        </p>
        <div className="w-36 h-1 bg-white/10 rounded-full mt-6 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-full bg-gold-gradient rounded-full"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <HelmetProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AudioProvider>
            <SEOHead />
            <AnimatePresence>
              {loading && <RoyalLoader onComplete={() => setLoading(false)} />}
            </AnimatePresence>
            <BrowserRouter>
              <Layout>
                <AnimatedRoutes />
              </Layout>
            </BrowserRouter>
          </AudioProvider>
        </LanguageProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default App;
