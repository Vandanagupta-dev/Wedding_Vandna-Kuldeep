import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { weddingConfig } from '../../config/weddingConfig';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

export const CountdownTimer: React.FC = () => {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
  });

  useEffect(() => {
    const targetDate = new Date(weddingConfig.general.weddingDateISO);

    const calculateTime = () => {
      const now = new Date();
      const diffSec = differenceInSeconds(targetDate, now);

      if (diffSec <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      const days = differenceInDays(targetDate, now);
      const hours = differenceInHours(targetDate, now) % 24;
      const minutes = differenceInMinutes(targetDate, now) % 60;
      const seconds = differenceInSeconds(targetDate, now) % 60;

      setTimeLeft({ days, hours, minutes, seconds, isPassed: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: t.common.days, value: timeLeft.days },
    { label: t.common.hours, value: timeLeft.hours },
    { label: t.common.minutes, value: timeLeft.minutes },
    { label: t.common.seconds, value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto py-2">
      {timeLeft.isPassed ? (
        <div className="text-center p-6 bg-gold-champagne/20 rounded-2xl border border-gold-champagne">
          <p className="font-serif text-lg font-bold text-gold-dark dark:text-gold-light">
            The Auspicious Wedding Festivities Have Begun! ✨
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6">
          {timeUnits.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-white/75 dark:bg-[#250813]/85 backdrop-blur-md border border-gold-champagne/40 shadow-royal relative overflow-hidden group hover:border-gold-champagne transition-all"
            >
              {/* Corner gold accents */}
              <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-gold-champagne/60" />
              <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-gold-champagne/60" />
              <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-gold-champagne/60" />
              <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-gold-champagne/60" />

              <span className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-royal-maroon dark:text-gold-light tracking-tight group-hover:scale-105 transition-transform">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="font-serif text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-semibold mt-1">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
