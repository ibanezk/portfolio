/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        chillax: ["Chillax", "sans-serif"],
        allura: ["Allura", "cursive"],
      },
      colors: {
        cosmic: {
          dark: "#030008",
          purple: "#1a0b2e",
          violet: "#7c3aed",
          neon: "#a855f7",
          glow: "#c084fc",
        },
      },
      dropShadow: {
        "neon-violet": ["0 0 15px rgba(168, 85, 247, 0.5)", "0 0 30px rgba(124, 58, 237, 0.3)"],
        "neon-strong": ["0 0 20px rgba(192, 132, 252, 0.8)", "0 0 45px rgba(168, 85, 247, 0.6)"],
        "planet-glow": "0 0 35px rgba(147, 51, 234, 0.6)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
