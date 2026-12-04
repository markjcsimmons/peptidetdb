const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    /**
     * Breakpoints in rem, not px: type and columns grow with the reader's browser text size, so the layout must switch
     * with them too. With px breakpoints, large text squeezed two columns into the room for one.
     */
    screens: { sm: "40rem", md: "48rem", lg: "64rem", xl: "80rem", "2xl": "96rem" },
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        soft: "var(--soft)",
        line: "var(--line)",
        track: "var(--track)",
        "mix-controlled": "var(--mix-controlled)",
        "mix-uncontrolled": "var(--mix-uncontrolled)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        "on-accent": "var(--on-accent)",
        warn: "var(--warn)",
        "warn-soft": "var(--warn-soft)",
      },
      fontFamily: {
        sans: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
      },
      /**
       * Type scale, kept small on purpose: page titles are 5xl (34px at the browser's default text size). Use these,
       * not arbitrary px values.
       */
      fontSize: {
        caption: ["0.8125rem", { lineHeight: "1.25rem" }],
        lg: ["1.0625rem", { lineHeight: "1.65rem" }],
        xl: ["1.125rem", { lineHeight: "1.65rem" }],
        "2xl": ["1.25rem", { lineHeight: "1.65rem" }],
        "3xl": ["1.5rem", { lineHeight: "1.9rem" }],
        "4xl": ["1.75rem", { lineHeight: "2.1rem" }],
        "5xl": ["2.125rem", { lineHeight: "2.5rem" }],
      },
      /** Radius scale: tile (controls, small boxes), card (panels). */
      borderRadius: {
        tile: "8px",
        card: "12px",
        panel: "12px",
      },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
};
