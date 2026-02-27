/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#1a2e1c",
        "forest": "#214028",
        "cream": "#EFEBD8",
        "ticket": "#F2F3E6",
        "background-light": "#f6f7f7",
        "background-dark": "#161c17",
      },
      fontFamily: {
        "display": ["Plus Jakarta Sans", "sans-serif"]
      },
    },
  },
  plugins: [],
}
