/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FEFAF3',
        cream: '#FDF5E6',
        parchment: '#F5EDD5',
        gold: {
          50: '#FEF8E7',
          100: '#FBF0C4',
          200: '#F5DC8A',
          300: '#E8C55A',
          400: '#D4A843',
          DEFAULT: '#C9A85C',
          600: '#A8863A',
          700: '#8B6914',
          800: '#6B500F',
          900: '#4A380A',
        },
        maroon: {
          light: '#9B2335',
          DEFAULT: '#7B1829',
          dark: '#5C1020',
        },
        rose: '#F2C4CE',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        heading: ['Cinzel', 'serif'],
        body: ['"Playfair Display"', 'Georgia', 'serif'],
        devanagari: ['"Noto Serif Devanagari"', 'serif'],
        sans: ['"Lato"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2.5s ease-in-out infinite',
        'spin-slow': 'spin 10s linear infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'countdown-tick': 'countdownTick 0.3s ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(201,168,92,0.3), 0 0 20px rgba(201,168,92,0.1)' },
          '50%': { boxShadow: '0 0 25px rgba(201,168,92,0.7), 0 0 50px rgba(201,168,92,0.3)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        countdownTick: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #FFE484 0%, #C9A85C 50%, #8B6914 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent 0%, rgba(255,228,132,0.6) 50%, transparent 100%)',
        'paper-texture': 'radial-gradient(ellipse at center, #FFF8E8 0%, #FDF5E6 60%, #F5EDD5 100%)',
      },
      boxShadow: {
        'envelope': '0 20px 60px rgba(139,105,20,0.25), 0 8px 25px rgba(0,0,0,0.15)',
        'gold-glow': '0 0 20px rgba(201,168,92,0.5)',
        'card': '0 4px 30px rgba(45,24,16,0.12)',
      },
    },
  },
  plugins: [],
}
