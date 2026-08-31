/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        dayak: {
          red: "#8E1616",
          gold: "#D89216",
          dark: "#1D1616",
          light: "#EEEEEE",
          green: "#1B4D3E",
        },
      },
    },
  },
  plugins: [],
};
