/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00346F',
          dark: '#0B4F9C',
          light: '#EFF6FF',
        },
        accent: {
          DEFAULT: '#FF6B00',
          hover: '#E05D00',
          light: '#FFF7ED',
        },
        trust: {
          DEFAULT: '#10B981',
          dark: '#047857',
          light: '#ECFDF5',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
