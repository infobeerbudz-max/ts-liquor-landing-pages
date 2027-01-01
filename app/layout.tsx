import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { GoogleAdsTracking } from "@/components/GoogleAdsTracking";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tsliquoryeg.ca"),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    siteName: "T's Liquor",
    type: "website",
    locale: "en_CA",
    images: [{ url: "/og.jpg", type: "image/jpeg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <head>
        <meta property="og:title" content="T's Liquor" />
        <meta property="og:image" content="https://tsliquoryeg.ca/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${display.variable} ${sans.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <GoogleAdsTracking />
      </body>
    </html>
  );
}
