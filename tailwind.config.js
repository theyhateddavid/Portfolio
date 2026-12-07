/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0b0c',
          900: '#0c0d0e',
          850: '#101112',
          800: '#141517',
          700: '#1a1b1e',
          600: '#222327',
          500: '#2c2d32',
          400: '#687169',
          300: '#929b92',
          200: '#b5bcb5',
          100: '#d0d5d0',
          50: '#eef0ed',
        },
      },
      fontFamily: {
        serif: ['Archivo', 'Arial', 'sans-serif'],
        sans: ['Archivo', 'Arial', 'sans-serif'],
        mono: ['Archivo', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'editorial': '-0.02em',
        'wider2': '0.15em',
        'widest2': '0.25em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        softPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        softPulse: 'softPulse 3s ease-in-out infinite',
        riseIn: 'riseIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
