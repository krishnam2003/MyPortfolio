/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gray: {
          900: '#0f1419',
          800: '#1a202c',
          700: '#2d3748',
        }
      }
    },
  },
  plugins: [],
}