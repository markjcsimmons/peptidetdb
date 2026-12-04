const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    /**
     * Breakpoints in rem, not px: type and columns grow with the reader's browser text size, so the layout must switch
     * with them too. With px breakpoints, large text squeezed two columns into the room for one.
     */
    screens: { sm: "40rem", md: "48rem", nav: "56rem", lg: "64rem", xl: "80rem", "2xl": "96rem" },
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        fg: "var(--fg)",
        soft: "var(--soft)",
        muted: "var(--muted)",
        line: "var(--line)",
        "line-soft": "var(--line-soft)",
        track: "var(--track)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-soft": "var(--accent-soft)",
        "accent-line": "var(--accent-line)",
        "on-accent": "var(--on-accent)",
        "on-accent-soft": "var(--on-accent-soft)",
        warn: "var(--warn)",
        "warn-soft": "var(--warn-soft)",
        sand: "var(--sand)",
        band: "var(--band)",
        "band-card": "var(--band-card)",
        "band-line": "var(--band-line)",
        "band-soft": "var(--band-soft)",
        "band-accent": "var(--band-accent)",
        "tier-1": "var(--tier-1)",
        "tier-2": "var(--tier-2)",
        "tier-3": "var(--tier-3)",
        "tier-4": "var(--tier-4)",
        "tier-2-soft": "var(--tier-2-soft)",
        "tier-2-ink": "var(--tier-2-ink)",
        "mix-uncontrolled": "var(--mix-uncontrolled)",
      },
      fontFamily: {
        sans: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
      },
      /**
       * Type scale. Page titles on ordinary pages are 5xl. The four display sizes are for the home page and peptide
       * profiles; their upper limits are in px so that a large browser text size does not blow headlines up as well.
       */
      fontSize: {
        caption: ["0.8125rem", { lineHeight: "1.25rem" }],
        lg: ["1.0625rem", { lineHeight: "1.65rem" }],
        xl: ["1.125rem", { lineHeight: "1.65rem" }],
        "2xl": ["1.25rem", { lineHeight: "1.65rem" }],
        "3xl": ["1.5rem", { lineHeight: "1.9rem" }],
        "4xl": ["1.75rem", { lineHeight: "2.1rem" }],
        "5xl": ["2.125rem", { lineHeight: "2.5rem" }],
        section: ["clamp(1.625rem, 2.6vw, 2.125rem)", { lineHeight: "1.12" }],
        display: ["clamp(2rem, 4vw, 48px)", { lineHeight: "1.05" }],
        name: ["clamp(2.5rem, 5.4vw, 64px)", { lineHeight: "1" }],
        stat: ["clamp(3.25rem, 6vw, 80px)", { lineHeight: "0.9" }],
      },
      /** Radius scale: tile (controls, small boxes), card (panels), panel (large panels). */
      borderRadius: {
        tile: "10px",
        card: "16px",
        panel: "20px",
      },
      maxWidth: { prose: "68ch", page: "77.5rem" },
    },
  },
  plugins: [],
};
