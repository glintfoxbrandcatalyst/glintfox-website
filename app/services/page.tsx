import React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Services } from "@/components/Services"
import ScrollTextReveal from "@/components/ScrollTextReveal"
import ScrollTiltedZoomGallery from "@/components/ScrollTiltedZoomGallery"
import { Testimonials } from "@/components/Testimonials"
import { ContactBanner } from "@/components/ContactBanner"
import { Footer } from "@/components/layout/Footer"

export const metadata = {
  title: "Our Services | Glintfox Brand Catalyst",
  description: "Explore our performance-driven services including brand design, web experiences, SEO architecture, high-ROAS paid ads, and AI chatbot flows.",
}

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Floating Navbar */}
      <Navbar />
      
      {/* Main Sections */}
      <main className="flex-grow pt-16 md:pt-20">
        {/* Services Showcase */}
        <Services />
        
        {/* Scroll text reveal */}
        <ScrollTextReveal />
        
        {/* Zoom gallery showcase */}
        <ScrollTiltedZoomGallery />
        
        {/* Testimonials */}
        <Testimonials />
        
        {/* Connect Banner */}
        <ContactBanner />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
