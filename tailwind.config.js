/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        fafirus: {
          green: "#377E36",
          blue: "#146A87",
        },
      },
      fontFamily: {
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 18px 52px rgba(17, 60, 67, 0.1)",
      },
    },
  },
  plugins: [],
};
