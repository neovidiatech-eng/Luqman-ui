import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#c8a746',
          dark: '#0d3f2d',
          accent: '#0b7a4d',
          light: '#f7f4ea',
          muted: '#6b7280'
        }
      },
      fontFamily: {
        arabic: ['var(--font-cairo)', 'var(--font-tajawal)', 'sans-serif']
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        float: 'float 4s ease-in-out infinite',
        'slide-rtl': 'slideRTL 0.5s ease forwards',
        pulseRing: 'pulseRing 2s ease-out infinite'
      },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-16px)' } },
        slideRTL: { '0%': { opacity: '0', transform: 'translateX(30px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        pulseRing: { '0%': { transform: 'scale(.95)', opacity: '.8' }, '70%': { transform: 'scale(1.2)', opacity: '0' }, '100%': { transform: 'scale(1.2)', opacity: '0' } }
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.08)',
        hover: '0 8px 40px rgba(0,0,0,0.16)',
        gold: '0 4px 24px rgba(200,167,70,0.25)'
      }
    }
  },
  plugins: []
} satisfies Config
