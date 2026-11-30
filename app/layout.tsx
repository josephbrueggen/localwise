import type { Metadata, Viewport } from "next";
import { Karla, Young_Serif } from "next/font/google";
import "../design-tokens.css";
import "./globals.css";
import "./site.css";

// Fonts: the person chose font option 3 in Figma on Nov 29 (2026).
// Headings: Young Serif (it has one weight, 400).
const heading = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-loaded-heading",
  display: "swap",
});

// Body: Karla. 800 is only for the lowercase "localwise" wordmark
// (--font-brand, logo option 4, chosen Nov 29).
const body = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-loaded-body",
  display: "swap",
});

// Public site address, used for share previews.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Fathom Analytics site ID (public; it appears in the page anyway).
const FATHOM_SITE_ID = process.env.NEXT_PUBLIC_FATHOM_SITE_ID || "SBVEZWWM";

// Tab title and link-preview text: the landing hero headline and subline.
const TITLE = "Localwise: Effective, actionable insights for your local shop";
const DESCRIPTION =
  "You focus on running your business. Localwise brings you the benefits of AI without all the hassle.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Localwise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F9FC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <head>
        <script src="https://cdn.usefathom.com/script.js" data-site={FATHOM_SITE_ID} defer />
      </head>
      <body>{children}</body>
    </html>
  );
}
