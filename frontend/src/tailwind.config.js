/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  jit: true,
  theme: {
    extend: {
      backgroundImage: {
        "shop": "url('/img/background.jpg')"
      }
    },
  },
  plugins: [],
}
