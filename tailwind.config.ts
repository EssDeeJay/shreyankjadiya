import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

/** Colours are CSS variables defined in globals.css. See DESIGN.md for roles. */
const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "640px", md: "800px", lg: "1080px", xl: "1320px" },
    extend: {
      fontFamily: { sans: ["var(--font-anek)", "system-ui", "sans-serif"] },
      colors: {
        paper: "var(--paper)",
        wash: "var(--wash)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        line: "var(--line)",
        field: "var(--field)",
        "on-field": "var(--on-field)",
        accent: "var(--accent)",
      },
      maxWidth: { page: "80rem", prose: "42rem" },
      fontSize: {
        // name: [size, line-height]
        small: ["1rem", "1.5"],
        body: ["1.1875rem", "1.6"],
        lead: ["clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)", "1.5"],
        h3: ["clamp(1.5rem, 1.3rem + 0.8vw, 2rem)", "1.15"],
        h2: ["clamp(2.125rem, 1.6rem + 2.2vw, 3.5rem)", "1.04"],
        h1: ["clamp(2.75rem, 1.9rem + 3.4vw, 4.75rem)", "0.96"],
      },
    },
  },
  plugins: [typography],
} satisfies Config;

export default config;
