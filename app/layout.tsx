import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RL Spencer Roofing | Southwest Florida's Trusted Roofer Since 2006",
    template: "%s | RL Spencer Roofing",
  },
  description:
    "Florida Licensed Roofer and Specialty Structure Contractor serving Southwest Florida since 2006. Expert roof repair, replacement, lanai, screen enclosures, storm shutters, carports, and more.",
  keywords: [
    "roofing Sarasota",
    "roof repair Sarasota",
    "roof replacement Florida",
    "storm shutters",
    "lanai construction",
    "screen enclosures",
    "FL roofing contractor",
    "RL Spencer Roofing",
  ],
  openGraph: {
    type: "website",
    siteName: "RL Spencer Roofing",
    title: "RL Spencer Roofing | Southwest Florida's Trusted Roofer",
    description:
      "Florida Licensed Roofer serving Southwest Florida since 2006. Roof repair, replacement, lanai, storm shutters & more.",
    images: [{ url: "/images/slider-1-slide-1-1770x742.jpg", width: 1770, height: 742 }],
  },
  metadataBase: new URL("https://www.rlspencerroofing.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Script
          src="https://embed.tawk.to/6a217e7e8705f01c350961b7/1jq9dc7h1"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
