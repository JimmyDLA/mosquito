/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        mosquito: '#A38544',
        palm: '#1A3328',
        wood: '#6E4528',
        plate: '#F7F3EC',
        lace: '#1C1410',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'Segoe UI', 'sans-serif'],
        brand: ['"League Spartan"', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        measure: '68ch',
      },
    },
  },
  plugins: [],
};
