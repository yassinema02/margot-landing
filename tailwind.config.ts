import type { Config } from "tailwindcss";

// Colours mirror the app's light theme (apps/mobile/theme/tokens.ts). Burgundy is
// the only brand colour: walnut, peach, sage and rust keep their names for their
// callers but resolve to it, as in the app.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FFFFFF",
        surface: "#F3F3F3",
        warm: "#F3F3F3",
        warm2: "#DEDEDE",
        ink: "#232326",
        ink2: "#525258",
        ink3: "#606064",
        ink4: "#A8A9AC",
        ink5: "#E0E0E0",
        walnut: "#8C3040",
        peach: "#8C3040",
        sage: "#8C3040",
        rust: "#8C3040",
        brandSoft: "#F6EBEE",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      // The app has two weights, 400 and 500: its semibold and bold roles render at 500.
      fontWeight: {
        semibold: "500",
        bold: "500",
      },
      // The app sets no tracking; titles keep a slight tightening for large sizes.
      letterSpacing: {
        tightest: "-0.02em",
        tighter2: "-0.02em",
        tight2: "-0.015em",
        tight3: "-0.015em",
        tight4: "-0.01em",
        tight5: "-0.01em",
        tight6: "0",
        tight7: "0",
        widish: "0",
        wider2: "0",
      },
    },
  },
  plugins: [],
};

export default config;
