import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        // Surface tokens (driven by CSS variables, set in globals.css)
        bg: "rgb(var(--bg) / <alpha-value>)",
        elevated: "rgb(var(--bg-elevated) / <alpha-value>)",
        cream: "rgb(var(--cream) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        "fg-muted": "rgb(var(--fg-muted) / <alpha-value>)",
        "fg-subtle": "rgb(var(--fg-subtle) / <alpha-value>)",
        divider: "rgb(var(--border) / <alpha-value>)",
        "divider-strong": "rgb(var(--border-strong) / <alpha-value>)",
        // Brand
        brand: {
          DEFAULT: "#1A4FAB",
          hover: "#143D87",
          soft: "rgb(var(--brand-soft) / <alpha-value>)",
        },
      },
      letterSpacing: {
        editorial: "-0.025em",
        tightest: "-0.04em",
      },
      fontSize: {
        // Editorial display sizes — used with font-serif
        "display-sm": ["clamp(34px, 4.5vw, 56px)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(38px, 5.5vw, 72px)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(48px, 8vw, 112px)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      maxWidth: {
        site: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
