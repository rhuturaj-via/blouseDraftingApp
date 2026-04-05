/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff7f2',
          100: '#ffe8d8',
          200: '#ffd0b3',
          300: '#f9ad82',
          400: '#ef8450',
          500: '#df6434',
          600: '#c14a23',
          700: '#9d381d',
          800: '#7d2f1d',
          900: '#66291d',
        },
        accent: {
          50: '#f5fbfa',
          100: '#dbf2ef',
          200: '#b7e3de',
          300: '#86cec7',
          400: '#4eb1ab',
          500: '#2d8d89',
          600: '#206f6e',
          700: '#1d5958',
          800: '#1a4746',
          900: '#173b3b',
        },
        sand: {
          50: '#fdfaf5',
          100: '#f5eddf',
          200: '#ead7ba',
          300: '#dfbf92',
          400: '#d2a66b',
          500: '#bf8650',
          600: '#a16940',
          700: '#845337',
          800: '#6d4531',
          900: '#5a3a2b',
        },
      },
      boxShadow: {
        panel: '0 20px 45px -24px rgba(102, 41, 29, 0.45)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(157, 56, 29, 0.16) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
