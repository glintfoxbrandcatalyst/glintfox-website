import React from "react"
import OurStory from "@/components/OurStory"
import { Stats } from "@/components/Stats"
import { WhyUs } from "@/components/WhyUs"
import { ContactBanner } from "@/components/ContactBanner"
import ScrollTiltedZoomGallery from "@/components/ScrollTiltedZoomGallery"
import Founders from "@/components/Founders"
import StoryNarrative from "@/components/StoryNarrative"

export const metadata = {
  title: "Our Story | Glintfox Brand Catalyst",
  description: "Learn about the mission, collective, and growth-obsessed minds behind Glintfox Brand Catalyst.",
}

export default function OurStoryPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Main Sections */}
      <main className="flex-grow">
        {/* Pinned reveal layout fits perfectly as the top section */}
        <OurStory />
        
        {/* The Origin and Ethos */}
        <StoryNarrative />

        {/* The Timeline and Evolution */}
        <ScrollTiltedZoomGallery/>

        {/* Meet the Founders */}
        <Founders />
        
        {/* Core methodology accordions */}
        <WhyUs />
        
        {/* Let's show the performance stats */}
        <Stats />
        
        {/* Audit booking request */}
        <ContactBanner />
      </main>
    </div>
  )
}
