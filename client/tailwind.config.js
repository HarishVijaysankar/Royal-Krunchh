/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1e1206',       // deep roasted crust brown/black
          primary: '#b45309',    // rich samosa golden brown
          emerald: '#92400e',    // warm deep crust
          fresh: '#16a34a',      // fresh mint chutney green
          accent: '#f59e0b',     // crispy golden yellow/amber
          amberDark: '#b45309',  // deep golden orange
          cream: '#fffdf7',      // crisp warm pastry cream
          creamDark: '#faeed5',  // golden pastry card bg
          charcoal: '#26190e',   // dark roasted brown-charcoal text
          muted: '#634b35',      // warm secondary text
          border: '#ecdcc8',     // warm border
          chutney: '#15803d',    // mint green accent
        },
        samosa: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(180, 83, 9, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'elevated': '0 10px 30px -4px rgba(180, 83, 9, 0.14), 0 4px 12px -2px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};
