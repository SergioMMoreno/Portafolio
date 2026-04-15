import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ─── Paleta del portfolio ───────────────────────────────
      colors: {
        background: "#F8FAFC",
        surface:    "#FFFFFF",
        "text-primary":   "#0B1220",
        "text-secondary": "#475569",
        "text-tertiary":  "#64748B",
        border:     "#E6E8EC",
        accent:     "#1D4ED8",
        "accent-hover": "#1E40AF",
      },
      // ─── Tipografía ─────────────────────────────────────────
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      // ─── Max width del contenido ────────────────────────────
      maxWidth: {
        content: "1200px",
        prose:   "760px",
      },
      // ─── Border radius ──────────────────────────────────────
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
