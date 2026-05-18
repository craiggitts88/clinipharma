import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-navy':   '#0A1F3C',
        'clinic-teal': '#00C49A',
        'cool-slate':  '#8899BB',
        'near-black':  '#0A0A14',
        'cloud-white': '#F0F4FA',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0A0A14 0%, #0A1F3C 60%, #0D2A4A 100%)',
        'teal-gradient': 'linear-gradient(135deg, #00C49A 0%, #00A882 100%)',
      },
      animation: {
        'float-slow':   'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite 1s',
        'float-fast':   'float 5s ease-in-out infinite 2s',
        'spin-slow':    'spin 20s linear infinite',
        'counter-in':   'counterIn 0.5s ease-out forwards',
        'fade-up':      'fadeUp 0.7s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-20px) rotate(5deg)' },
        },
        counterIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.25)',
        'teal-glow': '0 0 30px rgba(0, 196, 154, 0.2)',
      },
    },
  },
  plugins: [],
}

export default config
