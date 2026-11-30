import type { Preview } from "@storybook/nextjs-vite";
import { Karla, Young_Serif } from "next/font/google";
import "../design-tokens.css";
import "../app/globals.css";
import "../app/site.css";

// Same fonts and CSS variables as app/layout.tsx, so stories match the live site.
const heading = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-loaded-heading",
  display: "swap",
});
const body = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-loaded-body",
  display: "swap",
});

// The font tokens are defined on :root, so the font classes go on <html>.
if (typeof document !== "undefined") {
  document.documentElement.classList.add(heading.variable, body.variable);
}

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: { expanded: true },
  },
};

export default preview;
