/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#0000DD",
        blue: "#0000DD",
        milk: "#F1EEE6",
        line: "#E5E5E5",
        mute: "#6E6E6E",
        text: "#0B0B0D",
      },
      fontFamily: {
        ui: ['"Helvetica Neue"', "Helvetica", "Arial", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
