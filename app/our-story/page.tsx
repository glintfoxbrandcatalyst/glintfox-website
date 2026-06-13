import React from "react"
import { Navbar } from "@/components/layout/Navbar"
import OurStory from "@/components/OurStory"
import { Stats } from "@/components/Stats"
import { WhyUs } from "@/components/WhyUs"
import { ContactBanner } from "@/components/ContactBanner"
import { Footer } from "@/components/layout/Footer"

export const metadata = {
  title: "Our Story | Glintfox Brand Catalyst",
  description: "Learn about the mission, collective, and growth-obsessed minds behind Glintfox Brand Catalyst.",
}

export default function OurStoryPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Floating Navbar */}
      <Navbar />
      
      {/* Main Sections */}
      <main className="flex-grow">
        {/* Pinned reveal layout fits perfectly as the top section */}
        <OurStory />
        
        {/* Let's show the performance stats */}
        <Stats />
        
        {/* Core methodology accordions */}
        <WhyUs />
        
        {/* Audit booking request */}
        <ContactBanner />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
