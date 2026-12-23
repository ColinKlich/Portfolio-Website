/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Yamaha Blue livery
        yamaha: {
          blue: '#0b3b9e',
          'blue-bright': '#1e63e8',
          'blue-glow': '#4d8dff',
          red: '#e0283c',
          'red-bright': '#ff4d5e',
          steel: '#8a94a6',
          headlight: '#ffe9c9',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        swan: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      animation: {
        'drift': 'drift 30s ease-in-out infinite alternate',
        'breathe': 'breathe 18s ease-in-out infinite alternate',
        'r1-ride': 'r1-ride var(--spin-dur, .62s) linear infinite',
        'gear-snap': 'gearSnap .34s var(--ease)',
      },
      keyframes: {
        drift: {
          'from': { transform: 'translate3d(0,0,0) scale(1)' },
          'to': { transform: 'translate3d(-3.5%,2.5%,0) scale(1.06)' },
        },
        breathe: {
          'from': { transform: 'rotate(-7deg) translate3d(0,0,0)', opacity: '.62' },
          'to': { transform: 'rotate(-5deg) translate3d(2%,-1.5%,0)', opacity: '.92' },
        },
        'r1-ride': {
          '0%, 12.49%': { backgroundPosition: '0% 0%' },
          '12.5%, 24.99%': { backgroundPosition: '100% 0%' },
          '25%, 37.49%': { backgroundPosition: '0% 33.3333%' },
          '37.5%, 49.99%': { backgroundPosition: '100% 33.3333%' },
          '50%, 62.49%': { backgroundPosition: '0% 66.6667%' },
          '62.5%, 74.99%': { backgroundPosition: '100% 66.6667%' },
          '75%, 87.49%': { backgroundPosition: '0% 100%' },
          '87.5%, 100%': { backgroundPosition: '100% 100%' },
        },
        gearSnap: {
          '0%': { transform: 'scale(1)' },
          '35%': { transform: 'scale(1.28)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      borderRadius: {
        'r': '22px',
        'r-lg': '32px',
        'full': '9999px',
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities, matchUtilities, theme }) {
      addUtilities({
        // CSS variable-based utilities
        '.text-ink': { color: 'var(--ink)' },
        '.text-ink-2': { color: 'var(--ink-2)' },
        '.text-ink-3': { color: 'var(--ink-3)' },
        '.bg-paper': { backgroundColor: 'var(--paper)' },
        '.bg-line': { backgroundColor: 'var(--line)' },
        '.bg-line-2': { backgroundColor: 'var(--line-2)' },
        '.shadow-nav-scrolled': {
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,.78), 0 16px 40px -16px rgba(11,59,158,.34), 0 2px 8px -4px rgba(11,59,158,.18)',
        },
        '.letter-spacing-tight': { letterSpacing: '-0.035em' },
        '.antialiased': {
          WebkitFontSmoothing: 'antialiased',
          OsxFontSmoothing: 'grayscale',
        },
      });

      // Add arbitrary value support for CSS variable colors
      matchUtilities(
        {
          'bg-var': (value) => ({ backgroundColor: `var(${value})` }),
          'text-var': (value) => ({ color: `var(${value})` }),
          'border-var': (value) => ({ borderColor: `var(${value})` }),
        },
        { values: theme('colors') }
      );
    }),
  ],
}
