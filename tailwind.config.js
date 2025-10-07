/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: '#0c0b10',
        panel: '#171717',
        muted: '#9ca3af',
        amber: '#fbbf24',
        brand: {
          primary: '#7c3aed',
          secondary: '#06b6d4',
          accent: '#22c55e',
          gold: '#fbbf24',
          card: 'rgba(255,255,255,0.06)'
        }
      },
      backgroundImage: {
        'hero-gradient': "linear-gradient(135deg, rgba(124,58,237,.9), rgba(6,182,212,.9))",
        'cta-gradient': "linear-gradient(90deg, #7c3aed, #06b6d4)"
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      borderRadius: {
        xl: '16px',
        card: '1rem',
        button: '1rem'
      },
      boxShadow: {
        glow: '0 0 24px rgba(124,58,237,.35)'
      }
    }
  },
  plugins: [],
};
