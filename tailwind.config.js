/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A3228', // Hydro Dark Green
        secondary: '#f5f5f5', // Off-white background
        textDark: '#2a2b2a', // Main text charcoal
        badgeRed: '#e63946', // Sale badge red
        badgeGreen: '#7cb342', // New Arrival badge green
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
