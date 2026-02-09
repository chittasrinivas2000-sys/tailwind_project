/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class", // ✅ REQUIRED
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        BgColor:'var(--color-BgColor)',
        TextColor:'var(--color-TextColor)'
      },
    },
  },
  plugins: [],
}