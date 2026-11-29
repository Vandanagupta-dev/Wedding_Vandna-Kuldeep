import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingControls } from '../common/FloatingControls';
import { CustomCursor } from '../common/CustomCursor';
import { AnimatedBackground } from '../common/AnimatedBackground';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory transition-colors duration-300 relative selection:bg-gold-champagne selection:text-royal-maroon-dark overflow-x-hidden">
      <AnimatedBackground />
      <CustomCursor />
      <Navbar />
      <main className="flex-grow relative z-10">
        {children}
      </main>
      <FloatingControls />
      <Footer />
    </div>
  );
};
