/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#e86c8f",
        secondary: "#fbb1b7",
        dark: "#2d3748",
        light: "#f7fafc",
      }
    },
  },
  plugins: [],
}
