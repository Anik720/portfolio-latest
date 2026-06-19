import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ["'Cinzel'", "serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["'Inter'", "sans-serif"],
      },
      colors: {
        gold: "#c9a84c",
        "gold-light": "#e8c97a",
        "gold-dark": "#8b6914",
        cyan: "#00d4ff",
        indigo: "#6366f1",
        violet: "#8b5cf6",
        surface: "#0a1628",
      },
      animation: {
        "spin-slow": "spin 30s linear infinite",
        "float": "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
