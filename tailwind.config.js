/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { mood: "#a855f7" },
      boxShadow: { glow: "0 0 50px rgba(168,85,247,.18)" }
    }
  },
  plugins: []
};
