/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  safelist: [
    'animate-float'
  ],
  darkMode: false,
  theme: {
    extend: {
        fontFamily: {
            sans: ['Epilogue','Satoshi', 'sans-serif'],
        },
        colors: {
            primary: '#0038FF',
            secondary: '#00E0FF',
            dark: '#0A0A0A',
            light: '#F5F5F5',
        },
        animation: {
            float: 'float 6s ease-in-out infinite',
            wobble: 'wobble 1s ease-in-out infinite',
            spin3d: 'spin3d 3s linear infinite',
        },
        keyframes: {
            float: {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-8px)' }, // Subtle up/down
            },
            wobble: {
                '0%, 100%': { transform: 'rotate(0deg)' },
                '25%': { transform: 'rotate(3deg)' },
                '75%': { transform: 'rotate(-3deg)' },
            },
            spin3d: {
      '0%': { transform: 'rotateY(0deg)' },
      '100%': { transform: 'rotateY(360deg)' },
    },
        },
    },
  },
  plugins: [],
};
