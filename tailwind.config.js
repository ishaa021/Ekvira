export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18201d",
        muted: "#5d6863",
        line: "#dce7e1",
        brand: "#087f5b",
        "brand-dark": "#05523b",
        sun: "#f6b33f",
        sky: "#0877d8",
        cream: "#fbfaf4",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      boxShadow: {
        travel: "0 22px 70px rgba(15, 40, 32, 0.16)",
        soft: "0 18px 50px rgba(20, 40, 34, 0.08)",
      },
    },
  },
  plugins: [],
}
