/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        lapo: {
          green: '#008751',
          emerald: '#006b44',
          gold: '#f4b400',
          orange: '#f58220',
          mint: '#e7f7ef',
          line: '#d8e2dc',
        },
      },
      boxShadow: {
        panel: '0 18px 45px rgba(23, 32, 51, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
