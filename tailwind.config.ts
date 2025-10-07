import type { Config } from 'tailwindcss'
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Palette enrichie
          primary: '#7c3aed',     // violet premium
          secondary: '#06b6d4',   // cyan
          accent: '#22c55e',      // vert validation
          gold: '#fbbf24',        // héritage CTA or
          bg: '#0c0b10',          // fond profond
          card: 'rgba(255,255,255,0.06)'
        }
      },
      borderRadius: {
        '2xl': '1rem'
      },
      backdropBlur: {
        xs: '2px'
      },
      boxShadow: {
        glow: '0 0 24px rgba(124, 58, 237, 0.35)'
      }
      ,
      backgroundImage: {
        'hero': "linear-gradient(135deg, rgba(124,58,237,.9), rgba(6,182,212,.9))",
        'cta': "linear-gradient(90deg, #7c3aed, #06b6d4)"
      }
    }
  },
  darkMode: 'class',
  plugins: []
} satisfies Config
