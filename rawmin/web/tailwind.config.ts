
import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#2CB6C4",
          deep: "#14484E",
          dark: "#1B7E89",
          light: "#5CD3DD",
          soft: "#E0F5F7",
        },
        aqua: {
          DEFAULT: "#8DE3E8",
          light: "#EDF8F9",
          soft: "#D4F2F5",
          dark: "#45BAC3",
        },
        ivory: "#EDF8F9",
        gold: {
          DEFAULT: "#B89A60",
          light: "#D4BC87",
          dark: "#967A42",
        },
        forest: {
          DEFAULT: "#2CB6C4",
          dark: "#1B7E89",
          light: "#5CD3DD",
        },
        sage: {
          DEFAULT: "#8DE3E8",
          light: "#EDF8F9",
          dark: "#45BAC3",
        },
        charcoal: {
          DEFAULT: "#16393C",
          light: "#3F6468",
          dark: "#0F282A",
        },
        champagne: {
          DEFAULT: "#B89A60",
          light: "#D4BC87",
          dark: "#967A42",
        },
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "sans-serif"],
        body: ["var(--font-manrope)", "Manrope", "sans-serif"],
        heading: ["var(--font-aeonik)", "Aeonik", "Aeonik Light", "sans-serif"],
        serif: ["var(--font-aeonik)", "Aeonik", "Aeonik Light", "sans-serif"],
        display: ["var(--font-aeonik)", "Aeonik", "Aeonik Light", "sans-serif"],
        mono: ["var(--font-manrope)", "Manrope", "monospace"],
        helvetica: ["'Helvetica Neue'", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
