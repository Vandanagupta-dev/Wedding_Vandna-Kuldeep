import React, { useMemo } from 'react';

interface Petal {
  id: number;
  left: number; // percentage
  size: number; // px
  duration: number; // seconds
  delay: number; // seconds
  animName: 'petalFall1' | 'petalFall2';
  type: 'marigold' | 'rose' | 'jasmine' | 'goldSparkle';
}

interface Sparkle {
  id: number;
  top: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

export const AnimatedBackground: React.FC = () => {
  // 32 Falling flowers across the screen
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: 32 }, (_, i) => ({
      id: i,
      left: (i * 3.1 + (i % 5) * 1.8) % 97,
      size: 16 + (i % 6) * 4,
      duration: 8.5 + (i % 7) * 2,
      delay: (i * 0.45) % 10,
      animName: i % 2 === 0 ? 'petalFall1' : 'petalFall2',
      type: (['marigold', 'rose', 'jasmine', 'goldSparkle'] as const)[i % 4],
    }));
  }, []);

  // 20 Twinkling golden stardust sparkles
  const sparkles = useMemo<Sparkle[]>(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      top: (i * 4.8 + 6) % 92,
      left: (i * 5.1 + 4) % 95,
      size: 11 + (i % 3) * 5,
      duration: 2.8 + (i % 4) * 0.8,
      delay: (i * 0.4) % 4,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* ================= LAYER 1: VINTAGE INDIAN WEDDING BANARASI / BROCADE WEAVE TEXTURE ================= */}
      {/* Subtle royal jacquard weave pattern that covers the whole screen */}
      <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] mix-blend-multiply dark:mix-blend-screen pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="banarasi-weave" width="60" height="60" patternUnits="userSpaceOnUse">
              {/* Paisleys / Kalka motif */}
              <path
                d="M30 10 C35 10 40 15 40 22 C40 30 32 38 30 45 C28 38 20 30 20 22 C20 15 25 10 30 10 Z"
                fill="none"
                stroke="#B08848"
                strokeWidth="0.8"
              />
              <circle cx="30" cy="22" r="3" fill="#D4AF75" />
              <path d="M10 30 Q30 50 50 30" fill="none" stroke="#B08848" strokeWidth="0.5" strokeDasharray="2 2" />
              <path d="M10 30 Q30 10 50 30" fill="none" stroke="#B08848" strokeWidth="0.5" strokeDasharray="2 2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#banarasi-weave)" />
        </svg>
      </div>

      {/* ================= LAYER 2: CELEBRATION TORAN / MARIGOLD GARLAND (TOP BANNER) ================= */}
      {/* Royal Indian Wedding Genda Phool & Mango Leaves Toran hanging across the top */}
      <div className="absolute top-0 inset-x-0 h-16 sm:h-20 flex justify-between items-start opacity-75 dark:opacity-85 overflow-hidden">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="w-full h-full text-gold-champagne">
          <defs>
            {/* Mango leaf gradient */}
            <linearGradient id="mango-leaf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E7D32" />
              <stop offset="100%" stopColor="#1B5E20" />
            </linearGradient>
            {/* Orange marigold flower gradient */}
            <radialGradient id="marigold-head">
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="60%" stopColor="#FF9800" />
              <stop offset="100%" stopColor="#E65100" />
            </radialGradient>
            {/* Yellow marigold flower gradient */}
            <radialGradient id="marigold-yellow">
              <stop offset="0%" stopColor="#FFF9C4" />
              <stop offset="60%" stopColor="#FDD835" />
              <stop offset="100%" stopColor="#F57F17" />
            </radialGradient>
          </defs>

          {/* Golden Swag Strings */}
          <path d="M0 0 Q150 45 300 0 Q450 45 600 0 Q750 45 900 0 Q1050 45 1200 0" fill="none" stroke="#D4AF75" strokeWidth="2.5" />
          <path d="M0 0 Q150 65 300 0 Q450 65 600 0 Q750 65 900 0 Q1050 65 1200 0" fill="none" stroke="#B08848" strokeWidth="1" strokeDasharray="4 3" />

          {/* Marigold and Mango Leaves Clusters */}
          {Array.from({ length: 25 }, (_, i) => {
            const x = i * 50 + 10;
            const isYellow = i % 2 === 0;
            return (
              <g key={i} transform={`translate(${x}, ${i % 3 === 0 ? 12 : i % 3 === 1 ? 20 : 14})`}>
                {/* Mango Leaf */}
                <path d="M0 0 Q-6 16 0 28 Q6 16 0 0 Z" fill="url(#mango-leaf)" opacity="0.9" />
                {/* Marigold Drop */}
                <circle cx="0" cy="22" r="7.5" fill={isYellow ? "url(#marigold-yellow)" : "url(#marigold-head)"} />
                <circle cx="0" cy="22" r="4.5" fill={isYellow ? "#FFF59D" : "#FFE082"} opacity="0.8" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* ================= LAYER 3: ROYAL ARCH / JHAROKHA PILLARS (SUBTLE CORNERS) ================= */}
      {/* Top Left Rajasthani Jharokha Arch */}
      <div className="absolute top-0 left-0 w-44 sm:w-64 h-44 sm:h-64 opacity-25 dark:opacity-30 text-gold-champagne pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full fill-none stroke-current" strokeWidth="1.5">
          <path d="M0 0 L190 0 C160 30 140 70 140 120 C140 160 170 185 200 200 L0 200 Z" fill="currentColor" fillOpacity="0.04" stroke="none" />
          <path d="M0 10 L160 10 Q120 40 120 100 Q120 160 160 190" strokeDasharray="3 3" />
          <path d="M0 25 L140 25 Q100 50 100 100 Q100 150 140 175" />
          {/* Kalash Icon in Corner */}
          <circle cx="45" cy="45" r="16" fill="currentColor" fillOpacity="0.1" strokeWidth="1" />
          <path d="M35 50 Q45 60 55 50 Q45 42 35 50" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </div>

      {/* Top Right Rajasthani Jharokha Arch */}
      <div className="absolute top-0 right-0 w-44 sm:w-64 h-44 sm:h-64 opacity-25 dark:opacity-30 text-gold-champagne pointer-events-none transform -scale-x-100">
        <svg viewBox="0 0 200 200" className="w-full h-full fill-none stroke-current" strokeWidth="1.5">
          <path d="M0 0 L190 0 C160 30 140 70 140 120 C140 160 170 185 200 200 L0 200 Z" fill="currentColor" fillOpacity="0.04" stroke="none" />
          <path d="M0 10 L160 10 Q120 40 120 100 Q120 160 160 190" strokeDasharray="3 3" />
          <path d="M0 25 L140 25 Q100 50 100 100 Q100 150 140 175" />
          <circle cx="45" cy="45" r="16" fill="currentColor" fillOpacity="0.1" strokeWidth="1" />
        </svg>
      </div>

      {/* ================= LAYER 4: WARM WEDDING PALACE GLOWING ORBS ================= */}
      <div className="absolute top-10 right-10 w-[420px] h-[420px] rounded-full bg-gold-champagne/25 dark:bg-gold-champagne/15 blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/2 -left-32 w-[460px] h-[460px] rounded-full bg-[#EBD4D1]/40 dark:bg-[#641C32]/35 blur-3xl animate-pulse-glow" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-10 right-1/4 w-[480px] h-[480px] rounded-full bg-[#FFE082]/20 dark:bg-gold-champagne/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '1.2s' }} />

      {/* ================= LAYER 5: SLOW ROTATING VEDIC MANDALAS ================= */}
      {/* Top Right Slow Rotating Mandala */}
      <div className="absolute -top-32 -right-32 w-[580px] h-[580px] opacity-25 dark:opacity-30 text-gold-champagne">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow">
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="0.8" />
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((deg) => (
            <path
              key={deg}
              d="M100 100 Q118 68 100 20 Q82 68 100 100 Z"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="0.9"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="20" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="7" fill="currentColor" fillOpacity="0.35" />
        </svg>
      </div>

      {/* Bottom Left Reverse Rotating Mandala */}
      <div className="absolute -bottom-40 -left-40 w-[620px] h-[620px] opacity-20 dark:opacity-25 text-gold-dark">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-reverse">
          <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="5 3" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <path d="M100 100 Q115 62 100 18 Q85 62 100 100 Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.8" />
              <circle cx="100" cy="32" r="3.5" fill="currentColor" />
            </g>
          ))}
          <circle cx="100" cy="100" r="24" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* ================= LAYER 6: FLICKERING DIYAS & AARTI LAMPS ================= */}
      {/* 4 Brass Diya Lamps placed gracefully on the margins */}
      {[
        { id: 1, top: '18%', left: '4%', delay: '0s' },
        { id: 2, top: '35%', right: '4%', delay: '1.2s' },
        { id: 3, top: '65%', left: '3%', delay: '0.6s' },
        { id: 4, top: '82%', right: '5%', delay: '1.8s' },
      ].map((diya) => (
        <div
          key={diya.id}
          className="absolute animate-diya-flicker flex flex-col items-center pointer-events-none"
          style={{
            top: diya.top,
            left: (diya as any).left,
            right: (diya as any).right,
            animationDelay: diya.delay,
          }}
        >
          {/* Flame Halo */}
          <div className="w-8 h-8 rounded-full bg-gold-champagne/40 blur-md -mb-4" />
          {/* Sacred Diya Flame */}
          <div className="w-2.5 h-4.5 rounded-full bg-gradient-to-t from-[#D35400] via-[#F39C12] to-[#FFF9F0] shadow-[0_0_10px_#F1C40F]" />
          {/* Clay Diya Base */}
          <svg viewBox="0 0 32 16" className="w-6 h-3 text-[#B08848] fill-current opacity-80 mt-0.5">
            <path d="M0 4 C4 14 28 14 32 4 C24 8 8 8 0 4 Z" />
          </svg>
        </div>
      ))}

      {/* ================= LAYER 7: TWINKLING SPARKLING STARS ================= */}
      {sparkles.map((sp) => (
        <div
          key={sp.id}
          className="absolute animate-twinkle text-gold-champagne dark:text-gold-light"
          style={{
            top: `${sp.top}%`,
            left: `${sp.left}%`,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDuration: `${sp.duration}s`,
            animationDelay: `${sp.delay}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-[0_0_6px_rgba(212,175,117,0.85)]">
            <path d="M12 0L14.2 8.8L23 12L14.2 15.2L12 24L9.8 15.2L1 12L9.8 8.8L12 0Z" />
          </svg>
        </div>
      ))}

      {/* ================= LAYER 8: VIBRANT WEDDING FLOWER SHOWER (GENDA & GULAB) ================= */}
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute will-change-transform"
          style={{
            left: `${petal.left}%`,
            top: 0,
            width: `${petal.size}px`,
            height: `${petal.size * 1.3}px`,
            animation: `${petal.animName} ${petal.duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          {petal.type === 'marigold' ? (
            /* Golden Yellow Marigold Petal (Genda Phool) */
            <svg viewBox="0 0 30 40" fill="none" className="w-full h-full drop-shadow-md opacity-95">
              <path
                d="M15 0 C26 8 29 25 15 40 C1 25 4 8 15 0 Z"
                fill="url(#genda-grad)"
              />
              <defs>
                <linearGradient id="genda-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF176" />
                  <stop offset="45%" stopColor="#FFA000" />
                  <stop offset="100%" stopColor="#E65100" />
                </linearGradient>
              </defs>
            </svg>
          ) : petal.type === 'rose' ? (
            /* Royal Red Rose Petal (Gulab Ki Pankhudi) */
            <svg viewBox="0 0 30 40" fill="none" className="w-full h-full drop-shadow-md opacity-95">
              <path
                d="M15 0 C28 10 29 28 15 40 C1 28 2 10 15 0 Z"
                fill="url(#gulab-grad)"
              />
              <defs>
                <linearGradient id="gulab-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFCDD2" />
                  <stop offset="35%" stopColor="#D32F2F" />
                  <stop offset="100%" stopColor="#641C32" />
                </linearGradient>
              </defs>
            </svg>
          ) : petal.type === 'jasmine' ? (
            /* Mogra / Jasmine Flower (White & Gold) */
            <svg viewBox="0 0 30 40" fill="none" className="w-full h-full drop-shadow-sm opacity-90">
              <path
                d="M15 0 C24 9 26 26 15 40 C4 26 6 9 15 0 Z"
                fill="url(#mogra-grad)"
                stroke="#D4AF75"
                strokeWidth="0.8"
              />
              <defs>
                <linearGradient id="mogra-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="60%" stopColor="#FFF9F0" />
                  <stop offset="100%" stopColor="#FFE0B2" />
                </linearGradient>
              </defs>
            </svg>
          ) : (
            /* Shimmering Gold Flake */
            <div className="w-3 h-3 rounded-full bg-gradient-to-tr from-[#B08848] via-[#D4AF75] to-[#FFF9F0] shadow-[0_0_12px_#D4AF75] rotate-45 transform" />
          )}
        </div>
      ))}
    </div>
  );
};