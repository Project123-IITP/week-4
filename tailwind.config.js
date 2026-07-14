/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EFECE2',
        'paper-dark': '#E5E1D2',
        ink: '#232A3B',
        'ink-soft': '#414A61',
        brass: '#AD8A54',
        'brass-light': '#C9AC7A',
        wax: '#7A2E2E',
        'wax-dark': '#5E2222',
        line: '#D3CCB6',
        muted: '#716B5C',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        laid: "repeating-linear-gradient(180deg, rgba(35,42,59,0.035) 0px, rgba(35,42,59,0.035) 1px, transparent 1px, transparent 28px)",
      },
      boxShadow: {
        paper: '0 1px 2px rgba(35,42,59,0.06), 0 8px 24px -8px rgba(35,42,59,0.18), 0 24px 48px -24px rgba(35,42,59,0.22)',
      },
    },
  },
  plugins: [],
}
