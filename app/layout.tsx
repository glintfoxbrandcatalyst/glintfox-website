import type { Metadata } from "next";
import { Bricolage_Grotesque, Oswald } from "next/font/google";
import "./globals.css";
import SmokeCursor from "@/components/SmokeCursor";
import SmoothScroll from "@/components/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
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
      className={`${bricolage.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] font-sans selection:bg-[#E38900]/30 selection:text-[#0A0A0A]">
        <SmoothScroll />
        {/* <Navbar /> */}
        <Header/>
        {children}
        <Footer />
        {/* <SmokeCursor /> */}
      </body>
    </html>
  );
}
