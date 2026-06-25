/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        agri: {
          light: "#e6f4ea",
          green: "#2e7d32",
          dark: "#1b5e20",
          accent: "#ffb300",
        },
      },
    },
  },
  plugins: [],
};
