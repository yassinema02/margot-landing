import { Adamina, Geist } from "next/font/google";

// next/font must be called at module scope; every root layout shares these
// instances so the CSS variables stay identical.
//
// Same faces as the app (apps/mobile/theme/tokens.ts): Adamina for titles,
// Geist for everything else. Adamina has a single upright weight, so titles are
// never italic (globals.css turns off synthetic italics on the display face).

export const adamina = Adamina({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

// The app uses 400 and 500 only; <strong> is set to 500 in globals.css.
export const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-sans",
});
