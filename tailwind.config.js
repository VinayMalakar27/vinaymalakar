/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Unbounded', 'Manrope', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        orbit: {
          from: { transform: 'rotateX(-14deg) rotateY(0deg)' },
          to: { transform: 'rotateX(-14deg) rotateY(360deg)' },
        },
        pulseCore: { '50%': { transform: 'scale(1.1)' } },
        blink: { '50%': { opacity: '0' } },
      },
      animation: {
        orbit: 'orbit 26s linear infinite',
        core: 'pulseCore 4s ease-in-out infinite',
        blink: 'blink 1s steps(1) infinite',
      },
    },
  },
  plugins: [],
}
