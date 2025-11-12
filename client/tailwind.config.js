/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          900: '#1E3A8A'
        },
        secondary: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          900: '#4C1D95'
        },
        accent: {
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D'
        },
        dark: {
          800: '#1F2937',
          900: '#111827'
        }
      }
    },
  },
  plugins: [],
}