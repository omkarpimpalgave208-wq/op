/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF2F3',
          100: '#F9E2E4',
          200: '#F2C5C9',
          600: '#A51D26',
          700: '#8F1118',
          800: '#750D13',
        },
        rescue: {
          50: '#EEF3FD',
          100: '#DCE6FB',
          600: '#2457D6',
          700: '#1D47B3',
        },
        ink: {
          900: '#172033',
          600: '#687386',
        },
        surface: {
          bg: '#F7F8FA',
          card: '#FFFFFF',
          border: '#E5E8EF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
