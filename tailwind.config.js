/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      colors: {
        ink: '#0a0a0a',
        bone: '#f4f2ed',
        rust: '#c1440e',
        moss: '#2f3d2c',
        sand: '#d8d0bf',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
