/** @type {import('tailwindcss').Config} */
// Styling lives in src/app/globals.css (design tokens + components).
// Tailwind stays available for one-off utilities.
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        yamaha: { blue: '#0b3b9e', 'blue-bright': '#1e5fe0', 'blue-glow': '#4d8dff', red: '#d9233a' },
      },
    },
  },
  plugins: [],
};
