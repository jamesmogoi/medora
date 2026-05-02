import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const bodoni = Bodoni_Moda({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://medora.ke"),
  title: {
    template: "%s | Mēdora",
    default: "Mēdora — Crafted for Style. Designed for Life.",
  },
  description:
    "Mēdora is a Nairobi-based luxury handbag brand. Shop The Shopper Tote, The Lune Bag and more.",
  keywords: [
    "handbags",
    "luxury bags",
    "nairobi",
    "kenya",
    "tote bags",
    "medora",
  ],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://medora.ke",
    siteName: "Mēdora",
    title: "Mēdora — Crafted for Style. Designed for Life.",
    description: "Nairobi-based luxury handbags.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bodoni.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col antialiased bg-[#F7F5F2] text-[#1C1A18]">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
