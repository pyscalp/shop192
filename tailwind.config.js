/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0D1B2A',    // Deep Navy Blue
        'secondary': '#1B263B', // Darker Slate Blue
        'tertiary': '#415A77',   // Slate Gray
        'accent': '#FFD700',     // Gold / Vibrant Yellow
        'light': '#E0E1DD',      // Light Gray/Off-white
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(to right bottom, rgba(13, 27, 42, 0.9), rgba(27, 38, 59, 0.9)), url('/images/background.svg')",
      }
    },
  },
  plugins: [],
}