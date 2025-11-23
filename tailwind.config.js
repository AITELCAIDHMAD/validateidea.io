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
        'gradient-light': 'linear-gradient(to bottom right, #f8fafc, rgba(239, 246, 255, 0.3), rgba(250, 245, 255, 0.3))',
        'gradient-dark': 'linear-gradient(to bottom right, #030712, rgba(23, 37, 84, 0.2), rgba(59, 7, 100, 0.2))',

      }
    },
  },
  plugins: [],
}
