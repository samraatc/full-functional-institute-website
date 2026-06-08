/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#EBF4FA',
          100: '#d4ecf7',
          200: '#a8d8ea',
          300: '#7ec3dc',
          400: '#5aaec8',
          500: '#3f9bbd',
          600: '#2E86AB',
          700: '#234572',
          800: '#1E3A5F',
          900: '#0f2035',
        },
        neu: {
          bg:    '#e8edf2',
          light: '#ffffff',
          dark:  '#c5ccd5',
        },
        success: '#27AE60',
        warning: '#E67E22',
        danger:  '#E74C3C',
        accent:  '#2E86AB',
        // Oxford-inspired deep navy for the public site chrome
        oxford: {
          DEFAULT: '#002147',
          light:   '#0a2f5c',
          dark:    '#001631',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'Arial', 'sans-serif'],
        // Editorial serif for headings (Oxford aesthetic)
        display: ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
        serif:   ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        'neu':         '8px 8px 16px #c5ccd5, -8px -8px 16px #ffffff',
        'neu-hover':   '12px 12px 24px #c5ccd5, -12px -12px 24px #ffffff',
        'neu-pressed': 'inset 4px 4px 8px #c5ccd5, inset -4px -4px 8px #ffffff',
        'neu-sm':      '4px 4px 8px #c5ccd5, -4px -4px 8px #ffffff',
      },
      borderRadius: {
        'neu':     '16px',
        'neu-sm':  '10px',
        'neu-btn': '12px',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'count-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer:    'shimmer 2s linear infinite',
        'count-up': 'count-up 0.4s ease-out forwards',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
