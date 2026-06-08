/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EBF4FA', 100: '#d4ecf7', 200: '#a8d8ea',
          400: '#5aaec8', 600: '#2E86AB', 800: '#1E3A5F', 900: '#0f2035',
        },
        neu: { bg: '#e8edf2', light: '#ffffff', dark: '#c5ccd5' },
        success: '#27AE60', warning: '#E67E22', danger: '#E74C3C',
      },
      fontFamily: {
        sans:    ['Inter', 'Arial', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neu':         '8px 8px 16px #c5ccd5, -8px -8px 16px #ffffff',
        'neu-hover':   '12px 12px 24px #c5ccd5, -12px -12px 24px #ffffff',
        'neu-pressed': 'inset 4px 4px 8px #c5ccd5, inset -4px -4px 8px #ffffff',
        'neu-sm':      '4px 4px 8px #c5ccd5, -4px -4px 8px #ffffff',
      },
      borderRadius: { 'neu': '16px', 'neu-sm': '10px', 'neu-btn': '12px' },
    },
  },
  plugins: [],
};
