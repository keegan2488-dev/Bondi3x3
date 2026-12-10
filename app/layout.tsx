import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { siteUrl } from "@/content/site";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-jb",
  display: "swap",
});

const description =
  "Perth Swell is a professional 3x3 team built in Perth. Australia's four highest-ranked men. Globally tested, ready to build.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Perth 3x3",
  title: {
    default: "Perth Swell: Australia's four highest-ranked men",
    template: "%s · Perth Swell",
  },
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Perth Swell: Australia's four highest-ranked men",
    description,
    url: siteUrl,
    siteName: "Perth Swell",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "PERTH SWELL. Ride the swell.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perth Swell",
    description,
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=ps", sizes: "48x48" },
      { url: "/icon.svg?v=ps", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png?v=ps", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${barlow.variable} ${inter.variable} ${newsreader.variable} ${jetbrains.variable}`}>
      <body>
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
