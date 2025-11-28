/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1f87ff',
          foreground: '#ffffff',
          dark: '#0b5ed7',
          light: '#e6f2ff',
        },
        accent: {
          DEFAULT: '#22c55e',
          foreground: '#052e16',
        },
      },
    },
  },
  plugins: [],
}
