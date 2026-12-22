/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: "#04060c", navy: "#0a1226", navy2: "#101b38", brand: "#2f6bff", brand2: "#6aa0ff", violet: "#8b5cf6", cyan: "#22d3ee", pink: "#f472b6", silver: "#b9c2d3", muted: "#9aa6bd", line: "rgba(185,194,211,0.16)" },
      fontFamily: { display: ["Sora", "Inter", "system-ui", "sans-serif"], sans: ["Inter", "system-ui", "sans-serif"] },
      animation: { float: "float 6s ease-in-out infinite", marquee: "marquee 32s linear infinite", fadeup: "fadeup .7s ease both", orbit: "spin 40s linear infinite", "orbit-rev": "spin 26s linear infinite reverse", breathe: "breathe 3.2s ease-in-out infinite" },
      keyframes: { float: { "50%": { transform: "translateY(-10px)" } }, marquee: { to: { transform: "translateX(-50%)" } }, fadeup: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } }, breathe: { "50%": { opacity: "0.55", transform: "scale(1.06)" } } },
    },
  },
  plugins: [],
};
