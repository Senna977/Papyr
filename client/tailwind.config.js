/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deepInk: '#1A2B3C',
        papyrusTeal: '#2A9D8F',
        cloudGrey: '#F8F9FA',
        amberAlert: '#F4A261',
        greenSeal: '#2D6A4F',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        'papyr': '12px',
      }
    },
  },
  plugins: [],
}
