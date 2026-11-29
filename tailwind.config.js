/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        royal: {
          maroon: '#641C32',
          'maroon-dark': '#481222',
          'maroon-light': '#832844',
          'maroon-subtle': '#F8E9ED',
        },
        gold: {
          champagne: '#D4AF75',
          light: '#EAD7A5',
          dark: '#B08848',
          metallic: '#C59E58',
          shimmer: '#F7E7C4',
        },
        ivory: {
          DEFAULT: '#FFF9F0',
          pure: '#FFFFFF',
          warm: '#FAF4EB',
          dark: '#F3ECE0',
        },
        blush: {
          pink: '#EBD4D1',
          light: '#F8ECEB',
          soft: '#F4DFDC',
          dark: '#D8AEA8',
        },
        emerald: {
          deep: '#244A3B',
          dark: '#163126',
          light: '#376854',
          subtle: '#EAF3EF',
        },
      },
      fontFamily: {
        serif: ['Cinzel', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        script: ['"Great Vibes"', '"Alex Brush"', 'cursive'],
        body: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        hindi: ['"Rozha One"', '"Tiro Devanagari Hindi"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF75 0%, #F7E7C4 50%, #B08848 100%)',
        'maroon-gradient': 'linear-gradient(135deg, #641C32 0%, #481222 100%)',
        'royal-gradient': 'linear-gradient(135deg, #641C32 0%, #244A3B 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FFF9F0 0%, #FAF4EB 100%)',
      },
      boxShadow: {
        'royal': '0 10px 35px -5px rgba(100, 28, 50, 0.25)',
        'gold': '0 10px 30px -5px rgba(212, 175, 117, 0.35)',
        'card': '0 20px 40px -15px rgba(36, 74, 59, 0.08)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
      },
    },
  },
  plugins: [],
}
