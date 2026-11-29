import React from 'react';
import { motion } from 'framer-motion';
import { GaneshaMotif } from './Motifs';

interface AnimatedGaneshaProps {
  className?: string;
  showMantra?: boolean;
  mantraText?: string;
  size?: number;
}

export const AnimatedGanesha: React.FC<AnimatedGaneshaProps> = ({
  className = '',
  showMantra = true,
  mantraText = '॥ श्री गणेशाय नमः ॥',
  size = 110,
}) => {
  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Outer Divine Aura with breathing pulse and floating effect */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 220,
          damping: 20,
          duration: 1.2,
        }}
        className="relative flex items-center justify-center p-3"
      >
        {/* Pulsing Divine Halo / Ring of Light */}
        <motion.div
          animate={{
            scale: [1, 1.22, 1],
            opacity: [0.35, 0.75, 0.35],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-[#D4AF75]/60 pointer-events-none"
        />

        {/* Soft Golden Background Glow */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#FFA000]/25 via-[#FFD700]/30 to-[#FFF9F0]/40 blur-xl pointer-events-none animate-pulse" />

        {/* Floating Ganesha Idol with gentle bobbing movement */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative z-10 drop-shadow-[0_8px_24px_rgba(212,175,117,0.7)]"
        >
          <GaneshaMotif
            size={size}
            className="text-gold-champagne hover:scale-105 transition-transform cursor-pointer"
          />
        </motion.div>
      </motion.div>

      {/* Animated Mantra / Name Reveal */}
      {showMantra && (
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.5,
            duration: 0.9,
            ease: 'easeOut',
          }}
          className="flex flex-col items-center mt-1"
        >
          {/* Shlok / Mantra with Shimmering Gold Gradient and Letter Spacing */}
          <motion.h3
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="font-hindi text-base sm:text-lg md:text-xl font-bold tracking-[0.2em] text-[#D4AF75] drop-shadow-[0_2px_10px_rgba(212,175,117,0.4)]"
            style={{
              textShadow: '0 0 16px rgba(245, 200, 80, 0.45)',
            }}
          >
            {mantraText}
          </motion.h3>

          {/* Vakratunda Mahakaya Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="font-hindi text-[11px] sm:text-xs text-gold-light/90 tracking-widest mt-0.5 italic"
          >
            वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ • निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा
          </motion.p>
        </motion.div>
      )}
    </div>
  );
};