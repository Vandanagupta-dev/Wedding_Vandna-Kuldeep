import React from 'react';

interface MotifProps {
  className?: string;
  size?: number | string;
  color?: string;
}

export const GaneshaMotif: React.FC<MotifProps> = ({ className = 'w-16 h-16 text-gold-champagne', size, color }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    style={{ width: size, height: size, color }}
    aria-label="Lord Ganesha Motif"
  >
    {/* Stylized Lord Ganesha Icon */}
    <path d="M50 8 C40 8 32 14 30 24 C28 32 32 38 34 42 C30 44 26 48 24 54 C21 62 24 72 32 78 C38 82 46 84 50 84 C54 84 62 82 68 78 C76 72 79 62 76 54 C74 48 70 44 66 42 C68 38 72 32 70 24 C68 14 60 8 50 8 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
    {/* Tilak */}
    <path d="M47 16 C47 22 50 26 50 26 C50 26 53 22 53 16 Z" fill="currentColor" />
    <circle cx="50" cy="30" r="2.5" fill="currentColor" />
    {/* Ears */}
    <path d="M30 26 C22 28 16 36 18 46 C20 54 26 58 32 58" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M70 26 C78 28 84 36 82 46 C80 54 74 58 68 58" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Trunk */}
    <path d="M48 38 C48 50 44 58 45 68 C46 76 52 78 56 76 C60 74 61 68 57 66 C53 64 50 67 52 70" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    {/* Modak */}
    <path d="M68 64 C72 64 75 67 75 70 C75 73 72 76 68 76 C64 76 61 73 61 70 C61 67 64 64 68 64 Z" fill="currentColor" opacity="0.9" />
    {/* Auspicious crown tusk dots */}
    <circle cx="42" cy="48" r="1.5" fill="currentColor" />
    <circle cx="58" cy="48" r="1.5" fill="currentColor" />
  </svg>
);

export const FloralCorner: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position = 'top-left', className = 'text-gold-champagne w-16 h-16' }) => {
  const transform = {
    'top-left': 'rotate(0deg)',
    'top-right': 'rotate(90deg)',
    'bottom-right': 'rotate(180deg)',
    'bottom-left': 'rotate(270deg)',
  }[position];

  return (
    <div style={{ transform }} className={`inline-block ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
        <path d="M5 5 L40 5 C50 5 60 12 60 22 C60 32 50 40 40 40 L5 40 Z" strokeWidth="1.5" opacity="0.4" />
        <path d="M5 5 L5 40 C5 50 12 60 22 60 C32 60 40 50 40 40 L40 5 Z" strokeWidth="1.5" opacity="0.4" />
        <path d="M12 12 Q50 12 75 35 Q35 75 12 12 Z" fill="currentColor" fillOpacity="0.15" strokeWidth="1.5" />
        <circle cx="28" cy="28" r="7" fill="currentColor" fillOpacity="0.6" />
        <path d="M28 12 Q35 20 28 28 Q20 20 28 12 Z" fill="currentColor" />
        <path d="M12 28 Q20 35 28 28 Q20 20 12 28 Z" fill="currentColor" />
        <circle cx="5" cy="5" r="4" fill="currentColor" />
        <path d="M5 5 L95 5" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M5 5 L5 95" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    </div>
  );
};

export const MandalaDivider: React.FC<{ className?: string; text?: string }> = ({
  className = 'my-8',
  text,
}) => {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent via-gold-champagne to-gold-dark opacity-60" />
      <div className="flex items-center gap-1.5 text-gold-champagne">
        <span className="w-1.5 h-1.5 rounded-full bg-gold-champagne rotate-45" />
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current opacity-90">
          <path d="M12 2L14.4 8.6L21.5 9.1L16 13.8L17.7 20.8L12 17.2L6.3 20.8L8 13.8L2.5 9.1L9.6 8.6L12 2Z" />
        </svg>
        {text && (
          <span className="font-serif text-xs uppercase tracking-widest text-gold-dark px-2 font-semibold">
            {text}
          </span>
        )}
        <span className="w-1.5 h-1.5 rounded-full bg-gold-champagne rotate-45" />
      </div>
      <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent via-gold-champagne to-gold-dark opacity-60" />
    </div>
  );
};

export const KalashMotif: React.FC<MotifProps> = ({ className = 'w-10 h-10 text-gold-champagne' }) => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    {/* Coconut */}
    <circle cx="32" cy="18" r="10" fill="currentColor" fillOpacity="0.25" />
    {/* Mango Leaves */}
    <path d="M22 22 C20 12 26 8 32 10" strokeLinecap="round" />
    <path d="M42 22 C44 12 38 8 32 10" strokeLinecap="round" />
    <path d="M32 10 L32 2" strokeLinecap="round" strokeWidth="2.5" />
    {/* Kalash Pot */}
    <path d="M22 24 L42 24 L46 36 C48 44 44 52 32 52 C20 52 16 44 18 36 Z" fill="currentColor" fillOpacity="0.1" />
    <ellipse cx="32" cy="24" rx="10" ry="2" fill="currentColor" />
    {/* Swastika / Shubh mark */}
    <path d="M32 34 L32 42 M28 38 L36 38" strokeLinecap="round" strokeWidth="1.5" />
    {/* Base */}
    <path d="M24 52 L40 52 L38 56 L26 56 Z" fill="currentColor" />
  </svg>
);
