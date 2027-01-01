import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

/** Colours are CSS variables defined in globals.css. See DESIGN.md for roles. */
const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "640px", md: "800px", lg: "1080px", xl: "1320px" },
    extend: {
      fontFamily: { sans: ["var(--font-mona)", "system-ui", "sans-serif"] },
      colors: {
        bg: "var(--bg)",
        raise: "var(--raise)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        line: "var(--line)",
        accent: "var(--accent)",
      },
      fontSize: {
        small: ["1rem", "1.5"],
        body: ["1.125rem", "1.65"],
        lead: ["clamp(1.1875rem, 1.1rem + 0.45vw, 1.4375rem)", "1.5"],
      },
    },
  },
  plugins: [typography],
} satisfies Config;

export default config;
