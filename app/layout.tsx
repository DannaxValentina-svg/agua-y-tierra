import type { Metadata } from "next";
import { EB_Garamond, Fraunces, Hanken_Grotesk } from "next/font/google";
import { getStorymapContent } from "@/lib/storymap/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

// Body text: a classic book face.
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
});

// Small labels (eyebrows, buttons, tags): a sans stays crisp at small sizes.
const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const { meta } = getStorymapContent();

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. Dark Reader) add
    // attributes to <html> before React hydrates. This only silences
    // attribute mismatches on <html> itself, not on its children.
    <html
      lang="es"
      className={`${fraunces.variable} ${ebGaramond.variable} ${hankenGrotesk.variable} h-full antialiased`}
      data-snap={meta.scrollSnap ?? "off"}
      suppressHydrationWarning
    >
      <head>
        {/* The site has its own dark theme; ask the Dark Reader extension not
            to restyle it (its inline edits cause hydration mismatches). */}
        <meta name="darkreader-lock" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
