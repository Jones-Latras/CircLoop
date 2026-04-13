import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "leaflet/dist/leaflet.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "CircLoop - AI-Powered Circular Economy Platform for Caraga",
  description:
    "CircLoop connects waste generators, recyclers, local businesses, and LGUs across the Caraga region through four AI-powered modules: Smart Waste Scanner, Resource Marketplace, Food Waste Tracker, and Supply Chain Dashboard.",
  keywords: [
    "circular economy",
    "Caraga",
    "waste management",
    "AI",
    "recycling",
    "Philippines",
  ],
  openGraph: {
    title: "CircLoop - AI-Powered Circular Economy Platform",
    description:
      "Turning Caraga's waste into a circular resource economy with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-forest"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
