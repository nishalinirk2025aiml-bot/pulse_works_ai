/** @type {import('tailwindcss').Config} */ export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { ink: "#17243b", brand: "#4f46e5", mist: "#f5f7fb" },
      boxShadow: { soft: "0 12px 35px rgba(27,39,70,.07)" },
    },
  },
  plugins: [],
};
