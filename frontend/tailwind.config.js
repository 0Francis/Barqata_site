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
          DEFAULT: '#08CB00',
          50: '#E8FCE5',
          100: '#C8F7C1',
          200: '#9BF08E',
          300: '#6EE95B',
          400: '#3FDB32',
          500: '#08CB00',
          600: '#07B000',
          700: '#069500',
          800: '#057A00',
          900: '#045F00',
        },
        'accent': {
          DEFAULT: '#FFB22C',
          50: '#FFF8ED',
          100: '#FFEFD1',
          200: '#FFDDA3',
          300: '#FFC86A',
          400: '#FFB22C',
          500: '#FF9500',
          600: '#E67E00',
          700: '#B36200',
          800: '#804600',
          900: '#4D2A00',
        },
        // Legacy barqata colors for backward compatibility
        'barqata': {
          green: '#08CB00',
          'soil-moisture': '#4CAF50',
          'lime-accent': '#9BF08E',
          'solar-yellow': '#FFB22C',
          'carbon-dark': '#263238',
          'clean-white': '#F5F5F5',
          'solar-green': '#08CB00',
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