/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Strict monochromatic enterprise palette. No bright colors, no gradients.
        ink: {
          950: '#0A0A0B',
          900: '#111113',
          800: '#1C1C1F',
          700: '#2E2E32',
          600: '#454549',
        },
        slate: {
          500: '#6B6B70',
          400: '#8C8C91',
          300: '#B4B4B9',
          200: '#D6D6DA',
          100: '#E9E9EC',
          50: '#F5F5F6',
        },
        surface: '#FFFFFF',
        danger: '#B3261E',
        dangerSoft: '#FBEAE9',
        success: '#1C1C1F',
        successSoft: '#F0F0F1',
      },
      fontFamily: {
        display: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      spacing: {
        18: '4.5rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10,10,11,0.04), 0 4px 12px rgba(10,10,11,0.06)',
        card: '0 1px 3px rgba(10,10,11,0.05), 0 8px 24px rgba(10,10,11,0.06)',
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
      },
      keyframes: {
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(4px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
