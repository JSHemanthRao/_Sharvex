import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Left Coast Design Studio | Luxury Hospitality & Retail Design",
    template: "%s | Left Coast Design Studio",
  },
  description:
    "Left Coast Design Studio creates luxury hospitality interiors, flagship retail environments, and Michelin-caliber restaurant spaces from San Francisco.",
  applicationName: "Left Coast Design Studio",
  authors: [{ name: "Left Coast Design Studio" }],
  keywords: [
    "Left Coast Design Studio",
    "luxury hospitality design",
    "retail design studio",
    "flagship store design",
    "restaurant interior design",
    "Michelin restaurant design",
    "San Francisco design studio",
  ],
  metadataBase: new URL("https://leftcoast.refractweb.com"),
  openGraph: {
    title: "Left Coast Design Studio | Luxury Hospitality & Retail Design",
    description:
      "Luxury hospitality interiors, flagship retail environments, and fine dining spaces designed to elevate brand experience and commercial performance.",
    url: "https://leftcoast.refractweb.com",
    siteName: "Left Coast Design Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Left Coast Design Studio | Luxury Hospitality & Retail Design",
    description:
      "Luxury hospitality interiors, flagship retail environments, and fine dining spaces designed from San Francisco.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interTight.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
