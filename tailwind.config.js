/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0b0b0c',
          900: '#131316',
          800: '#1d1d22',
          700: '#2a2a31',
        },
        champagne: {
          50: '#fbf7ef',
          100: '#f6efe0',
          200: '#ece0c4',
          300: '#ddc99b',
          400: '#cbad70',
          500: '#bd9650',
          600: '#a87e42',
          700: '#876337',
          800: '#6e5030',
          900: '#5b4229',
        },
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.3em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        fadeIn: 'fadeIn 1.2s ease both',
        slowZoom: 'slowZoom 18s ease-in-out infinite alternate',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
};
