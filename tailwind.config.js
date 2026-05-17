/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        legal: {
          black: '#070708',      // Pure high-end matte black
          charcoal: '#0F0F11',   // Rich deep background gray
          card: '#16161A',       // Elevated glassmorphism card fill
          border: '#2C2B30',     // Subtle outline divider
          gold: {
            DEFAULT: '#C5A880',  // Warm champagne gold
            light: '#E2D5C3',    // Light ivory gold
            dark: '#9E8056',     // Antique bronze gold
            accent: '#D4AF37',   // Highly reflective luxury gold
            glow: 'rgba(197, 168, 128, 0.15)',
          }
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Outfit"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'gold-shimmer': 'gold-shimmer 4s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'pulse-glow': 'pulse-glow 2s infinite ease-in-out',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        'gold-shimmer': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.3', filter: 'drop-shadow(0 0 5px rgba(197, 168, 128, 0.3))' },
          '50%': { opacity: '0.8', filter: 'drop-shadow(0 0 15px rgba(197, 168, 128, 0.6))' },
        }
      },
      boxShadow: {
        'luxury-glow': '0 0 25px rgba(197, 168, 128, 0.08)',
        'luxury-gold': '0 4px 20px rgba(197, 168, 128, 0.12)',
        'luxury-dark': '0 10px 40px rgba(0, 0, 0, 0.8)',
      }
    },
  },
  plugins: [],
}
