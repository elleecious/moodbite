/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        moodbite: {
          blush: '#ef8fa8',
          rose: '#d96d8d',
          plum: '#553d58',
          cream: '#fff9f7',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'soft-rose': '0 10px 25px rgba(216, 154, 170, 0.13)',
      },
    },
  },
  plugins: [],
};
