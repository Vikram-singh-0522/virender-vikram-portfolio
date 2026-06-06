import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-inter-tight)", "sans-serif"],
        mono: ["var(--font-space)", "monospace"],
      },
      colors: {
        ink: "#020617",
        electric: "#3B82F6",
        cyan: "#06B6D4",
        violet: "#8B5CF6",
      },
      boxShadow: {
        glow: "0 0 60px rgba(59,130,246,.16)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148,163,184,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
