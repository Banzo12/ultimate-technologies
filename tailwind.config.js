/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: "#04060c", navy: "#0a1226", navy2: "#101b38", brand: "#2f6bff", brand2: "#6aa0ff", silver: "#b9c2d3", muted: "#9aa6bd", line: "rgba(185,194,211,0.16)" },
      fontFamily: { display: ["Sora", "Inter", "system-ui", "sans-serif"], sans: ["Inter", "system-ui", "sans-serif"] },
      animation: { orbit: "spin 40s linear infinite", "orbit-rev": "spin 26s linear infinite reverse", breathe: "breathe 3.2s ease-in-out infinite" },
      keyframes: { breathe: { "50%": { opacity: "0.55", transform: "scale(1.06)" } } },
    },
  },
  plugins: [],
};
