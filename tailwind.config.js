/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--c-obsidian) / <alpha-value>)',
        charcoal: 'rgb(var(--c-charcoal) / <alpha-value>)',
        footer: 'rgb(var(--c-footer) / <alpha-value>)',
        white: 'rgb(var(--c-white) / <alpha-value>)',
        neutral: { 200: 'rgb(var(--c-n200) / <alpha-value>)', 300: 'rgb(var(--c-n300) / <alpha-value>)', 400: 'rgb(var(--c-n400) / <alpha-value>)', 500: 'rgb(var(--c-n500) / <alpha-value>)', 600: 'rgb(var(--c-n600) / <alpha-value>)' },
        ink: '#0B0B0B',
        gold: { DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)', light: 'rgb(var(--c-gold-light) / <alpha-value>)', dark: '#9C7C1F' },
        emerald: { royal: '#064E3B' },
        choco: '#4A2C2A',
      },
      fontFamily: {
        royal: ['Cinzel', 'serif'],
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(212,175,55,0.2), 0 20px 60px -20px rgba(212,175,55,0.25)',
      },
    },
  },
  plugins: [],
}
