/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'slate-900': '#0f172a',
        'white-stark': '#ffffff',
        'cyan-600': '#0891b2',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontWeight: {
        medium: '500',
        extrabold: '800',
      },
      letterSpacing: {
        tighter: '-.05em',
        tight: '-.025em',
      }
    },
  },
  plugins: [],
}
