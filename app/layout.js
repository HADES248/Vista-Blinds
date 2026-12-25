import "./globals.css";
import { GeistSans } from "geist/font/sans";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { SITE_URL } from "../lib/site";

const DESCRIPTION =
  "Vista Fashions - India's largest window blinds brand. Roller, zebra, wooden, aluminium and more, made in our own factory.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Vista Fashions | Window Blinds", template: "%s | Vista Fashions" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Vista Fashions",
    locale: "en_IN",
    title: "Vista Fashions | Window Blinds",
    description: DESCRIPTION,
    images: [{ url: "/images/hero.jpeg", width: 2560, height: 1067, alt: "Vista Fashions window blinds" }],
  },
  twitter: { card: "summary_large_image" },
};

// colours the browser bar on phones
export const viewport = { themeColor: "#0185cd" };

// The font classes go on <html> (not <body>) so Tailwind can see the
// --font-geist-sans variable everywhere.
export default function RootLayout({ children }) {
  return (
    <html data-scroll-behavior="smooth" lang="en" className={`${GeistSans.variable}`}>
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}