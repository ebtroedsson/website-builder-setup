import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B2947",
          50: "#EBF0F6",
          100: "#CBD9E8",
          200: "#9FB9D3",
          300: "#6E93B7",
          400: "#436F98",
          500: "#284F73",
          600: "#1B3B5B",
          700: "#122B45",
          800: "#0B2947",
          900: "#071A2E",
          950: "#040F1B",
        },
        teal: {
          DEFAULT: "#14B8A6",
          50: "#E9FBF8",
          100: "#CBF5EE",
          200: "#98EADD",
          300: "#5FDBC8",
          400: "#2FC7B0",
          500: "#14B8A6",
          600: "#0E9488",
          700: "#0B766D",
          800: "#095E57",
          900: "#074A45",
        },
        paper: "#F6F8FA",
        ink: "#0B1220",
        muted: "#5B6B7F",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,41,71,0.06), 0 8px 24px -12px rgba(11,41,71,0.18)",
        lift: "0 12px 40px -12px rgba(11,41,71,0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
