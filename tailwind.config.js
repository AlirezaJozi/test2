/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F4',
        sand: '#F1EAE0',
        beige: '#D8C8B6',
        gold: {
          DEFAULT: '#B89B70',
          dark: '#9A7E55',
          light: '#D6C1A0',
        },
        coffee: {
          DEFAULT: '#302923',
          light: '#4A4037',
          dark: '#211C18',
        },
        blush: {
          DEFAULT: '#EAD9D6',
          soft: '#F5EDEA',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px -30px rgba(48, 41, 35, 0.28)',
        card: '0 18px 50px -24px rgba(48, 41, 35, 0.22)',
        lift: '0 30px 80px -35px rgba(48, 41, 35, 0.42)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(50%)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        marquee: 'marquee 42s linear infinite',
        'spin-slow': 'spin-slow 28s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
