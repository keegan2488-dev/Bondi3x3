import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { brand, siteUrl } from "@/content/site";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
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
  "Perth Swell, a 3x3 team. Australia's four highest-ranked men. World Cup bronze. Hunting LA 2028 and a home Games in Brisbane 2032.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.name} — Australia's four highest-ranked men`,
    template: `%s — ${brand.name}`,
  },
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: `${brand.name} — Australia's four highest-ranked men`,
    description,
    url: siteUrl,
    siteName: brand.name,
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "PERTH SWELL, a 3x3 team. Australia's four highest-ranked men. One coast-to-court mission.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description,
    images: ["/og.jpg"],
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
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
