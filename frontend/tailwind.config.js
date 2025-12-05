/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary color palette - lighter green
        'primary': {
          DEFAULT: '#2ECC71',
          50: '#ECFDF1',
          100: '#D1FADF',
          200: '#A7F3C9',
          300: '#6EE7A0',
          400: '#4ADE80',
          500: '#2ECC71',
          600: '#22C55E',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
        },
        // Legacy barqata colors for backward compatibility
        'barqata': {
          green: '#2ECC71',
          'soil-moisture': '#4CAF50',
          'lime-accent': '#A5D6A7',
          'solar-yellow': '#F9A825',
          'carbon-dark': '#263238',
          'clean-white': '#F5F5F5',
          'solar-green': '#2ECC71',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'hover': '0 6px 20px rgba(0, 0, 0, 0.08)',
      },
      transitionProperty: {
        'transform-shadow': 'transform, box-shadow',
      },
    },
  },
  plugins: [],
}