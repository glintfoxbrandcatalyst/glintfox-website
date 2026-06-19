import type { Metadata } from "next";
import { Syne, Outfit, Anton } from "next/font/google";
import "./globals.css";
import SmokeCursor from "@/components/SmokeCursor";
import SmoothScroll from "@/components/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Glintfox Brand Catalyst | Kinetic Digital Marketing Agency",
  description: "A premium digital agency specializing in SEO, Paid Ads, Social Media, Web Design, and Brand Strategy that drives exponential growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${anton.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] font-sans selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A]">
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
        {/* <SmokeCursor /> */}
      </body>
    </html>
  );
}
