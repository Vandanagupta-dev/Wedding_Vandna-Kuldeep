import React from 'react';

interface MotifProps {
  className?: string;
  size?: number | string;
  color?: string;
}

export const GaneshaMotif: React.FC<MotifProps> = ({ className = 'w-20 h-20 text-gold-champagne', size, color }) => (
  <svg
    viewBox="0 0 120 120"
    fill="currentColor"
    className={className}
    style={{ width: size, height: size, color }}
    aria-label="Bhagwan Shri Ganesh"
  >
    <defs>
      <linearGradient id="ganesh-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF9E6" />
        <stop offset="40%" stopColor="#E5C158" />
        <stop offset="100%" stopColor="#B08848" />
      </linearGradient>
      <radialGradient id="halo-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFD700" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#B08848" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Radiant Divine Halo behind Ganesha */}
    <circle cx="60" cy="58" r="48" fill="url(#halo-glow)" />
    <circle cx="60" cy="58" r="42" fill="none" stroke="url(#ganesh-gold)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

    {/* Royal Pagdi / Mukut (Crown) */}
    <path
      d="M48 24 Q60 10 72 24 Q68 18 60 12 Q52 18 48 24 Z"
      fill="url(#ganesh-gold)"
    />
    <path
      d="M44 32 Q60 16 76 32 L72 36 Q60 22 48 36 Z"
      fill="url(#ganesh-gold)"
    />
    {/* Kalash on Crown */}
    <circle cx="60" cy="11" r="3" fill="#FFE57F" />
    <path d="M59 8 L61 8 L60 4 Z" fill="#FFE57F" />

    {/* Auspicious Tilak & Chandan (Tripund with red bindi) */}
    <path
      d="M58 28 C58 24 62 24 62 28 C62 33 60 36 60 36 C60 36 58 33 58 28 Z"
      fill="#D32F2F"
    />
    <circle cx="60" cy="38" r="2.2" fill="#D32F2F" />
    <path d="M54 32 Q60 35 66 32" stroke="#FFD54F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M55 35 Q60 37.5 65 35" stroke="#FFD54F" strokeWidth="1.2" strokeLinecap="round" fill="none" />

    {/* Divine Eyes */}
    <ellipse cx="51" cy="42" rx="3.5" ry="1.8" fill="#FFF9F0" transform="rotate(-10 51 42)" />
    <circle cx="51.5" cy="42" r="1.2" fill="#3E2723" />
    <ellipse cx="69" cy="42" rx="3.5" ry="1.8" fill="#FFF9F0" transform="rotate(10 69 42)" />
    <circle cx="68.5" cy="42" r="1.2" fill="#3E2723" />

    {/* Large Royal Ears (Soop jaise kaan) */}
    {/* Left Ear */}
    <path
      d="M44 36 C30 36 22 48 24 64 C26 74 34 78 42 74 C40 68 40 52 44 42"
      fill="none"
      stroke="url(#ganesh-gold)"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path d="M30 52 Q35 62 40 64" stroke="url(#ganesh-gold)" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" />
    {/* Right Ear */}
    <path
      d="M76 36 C90 36 98 48 96 64 C94 74 86 78 78 74 C80 68 80 52 76 42"
      fill="none"
      stroke="url(#ganesh-gold)"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path d="M90 52 Q85 62 80 64" stroke="url(#ganesh-gold)" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" />

    {/* Graceful Curved Trunk (Vakratunda) */}
    <path
      d="M58 46 C58 60 52 72 54 82 C56 92 68 94 72 88 C75 84 73 78 67 80 C63 81 61 86 64 88"
      fill="none"
      stroke="url(#ganesh-gold)"
      strokeWidth="3.8"
      strokeLinecap="round"
    />
    {/* Modak in Trunk / Hand */}
    <circle cx="69" cy="81" r="4.5" fill="#FFA000" />
    <circle cx="69" cy="79" r="2" fill="#FFF176" />

    {/* Single Tusk (Ekdanta) on Right, Broken on Left */}
    <path d="M50 56 L46 62" stroke="#FFF9F0" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M70 56 L74 65 L72 65 Z" fill="#FFF9F0" />

    {/* Abhay Mudra (Blessing Hand) with Swastika */}
    <g transform="translate(80, 68) scale(0.7)">
      <path d="M4 12 C4 4 14 0 20 6 C24 10 24 18 18 24 C12 28 4 20 4 12 Z" fill="url(#ganesh-gold)" opacity="0.85" />
      {/* Mini Holy Swastika on Palm */}
      <path d="M12 9 L12 17 M8 13 L16 13 M12 9 L15 9 M16 13 L16 16 M12 17 L9 17 M8 13 L8 10" stroke="#B08848" strokeWidth="1" strokeLinecap="round" />
    </g>

    {/* Sacred Peetha / Lotus Base */}
    <path
      d="M32 98 Q60 90 88 98 Q60 106 32 98 Z"
      fill="url(#ganesh-gold)"
      opacity="0.9"
    />
    {[42, 50, 60, 70, 78].map((x) => (
      <path key={x} d={`M${x} 94 Q${x} 102 ${x + 2} 102`} stroke="#FFF9F0" strokeWidth="0.8" opacity="0.6" />
    ))}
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
