/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'main-blue-color': 'var(--main-blue-color)',
        'main-blue-color-hover': 'var(--main-blue-color-hover)',
        'main-dark': '#121212',
        'main-dark2_': '#1A1A1A',
        'main-dark2': '#111827',
        'main-dark3': '#262626',
        'bright-white': '#FFFFFF',

      },
      backgroundColor: {
        'main-blue-color': 'var(--main-blue-color)',
        'main-blue-color-hover': 'var(--main-blue-color-hover)',
      }
    },
  },
  plugins: [],
}
