import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Analytics } from "./components/analytics";
import localFont from "next/font/local";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { site } from "./social";
import "./globals.css";
import "./resources.css";
import "./pages.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-sans",
});

const serif = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-serif",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(site),
  applicationName: "BRAID",
  title: {
    default: "BRAID",
    template: "%s | BRAID",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Suspense fallback={null}><Analytics /></Suspense>
      </body>
    </html>
  );
}
