import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "bg-void": "#0a0a0f",
        "bg-dark": "#0d0d1a",
        "bg-card": "#111120",
        "accent-cyan": "#00f5c4",
        "accent-purple": "#7b61ff",
        "accent-glow": "rgba(0,245,196,0.15)",
        "text-dim": "#6b7280",
      },
    },
  },
  plugins: [],
};

export default config;