import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F5F0",
        charcoal: "#242321",
        gold: { DEFAULT: "#B9955B", light: "#D4BC91", dark: "#8F7142" },
        walnut: "#6B4C35",
        espresso: "#211C18",
        stone: { line: "#E6DFD4", muted: "#6F6A63" },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.28em" },
      maxWidth: { site: "1320px" },
      transitionTimingFunction: { luxe: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
export default config;
