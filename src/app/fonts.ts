import { Google_Sans, Noto_Sans_Georgian } from "next/font/google";
import localFont from "next/font/local";

// Body text: Google Sans covers Georgian, Latin and Cyrillic, so all three languages share one font.
// One variable file per script covers every weight in use (400–700). Not preloaded: only the heading font is,
// because the H1 is the largest text on the first screen; body text shows in the fallback font until this arrives.
export const googleSans = Google_Sans({
  subsets: ["georgian", "latin", "cyrillic"],
  preload: false,
  variable: "--font-google-sans",
  display: "swap",
  // Next.js has no size data for this font; without an explicit fallback it warns on every page.
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: false,
});

// Headings: FiraGO, a Georgian-first typeface (also Latin + Cyrillic). OFL licence in src/fonts/firago.
// The file is cut down to Georgian, Latin, Cyrillic and punctuation (51 KB instead of 258 KB). Preloaded: it draws the H1.
export const firaGO = localFont({
  src: "../fonts/firago/FiraGO-Bold.woff2",
  weight: "700",
  variable: "--font-firago",
  display: "swap",
});

// Fallback for any Georgian glyph the fonts above might miss.
export const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  variable: "--font-noto-georgian",
  display: "swap",
  preload: false,
});

export const fontVariables = [googleSans.variable, firaGO.variable, notoGeorgian.variable].join(" ");
