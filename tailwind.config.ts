import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0C11",
          soft: "#12151D",
          line: "#1E2230",
        },
        brand: {
          DEFAULT: "#3B5BFF",
          dim: "#2B44C7",
          bright: "#6C84FF",
          glow: "#3B5BFF33",
        },
        signal: {
          DEFAULT: "#43E5C8",
        },
        slate: {
          50: "#F6F7F9",
          100: "#EEF0F4",
          200: "#DFE2EA",
          300: "#C3C8D4",
          400: "#8B92A6",
          500: "#5F6579",
          600: "#454A5C",
          700: "#30333F",
          800: "#1C1E27",
          900: "#0F1117",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body:    ["var(--font-body)",    "sans-serif"],
        mono:    ["var(--font-mono)",    "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, #1E2230 1px, transparent 1px), linear-gradient(to bottom, #1E2230 1px, transparent 1px)",
        "brand-radial":
          "radial-gradient(circle at 70% 30%, #3B5BFF33, transparent 60%)",
      },
      boxShadow: {
        "brand-glow":  "0 0 0 1px #3B5BFF22, 0 20px 60px -20px #3B5BFF55",
        card:          "0 2px 10px -2px rgba(15,17,23,0.06)",
        "card-hover":  "0 20px 40px -12px rgba(15,17,23,0.18)",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "0.5" },
          "50%":       { opacity: "1" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeInDown: {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-slow":  "pulse-slow 3s ease-in-out infinite",
        marquee:       "marquee 30s linear infinite",
        fadeInDown:    "fadeInDown 0.15s ease-out",
        slideUp:       "slideUp 0.3s ease-out",
      },
      borderRadius: {
        "2xl":  "1rem",
        xl2:    "1.25rem",
      },
      spacing: {
        "4.5": "1.125rem",
      },
    },
  },
  plugins: [],
};
export default config;
