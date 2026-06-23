import React from "react"
import { Services } from "@/components/Services"
import { FeaturedWork } from "@/components/FeaturedWork"
import { WhyUs } from "@/components/WhyUs"
import { Testimonials } from "@/components/Testimonials"
import { ContactBanner } from "@/components/ContactBanner"
import Hero from "@/components/Hero"
import Carousel from "@/components/Carousel"
import ScrollImageExpand from "@/components/ScrollImageExpand"
import ScrollTextReveal from "@/components/ScrollTextReveal"
import { BrandLogos } from "@/components/BrandLogos"
import { BrandLogosColored } from "@/components/BrandLogosColored"


export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Main Sections */}
      <main className="flex-grow">

        
        {/* Hero Section */}
        <Hero />
        
        {/* Brand Logos Marquee */}
        <BrandLogos />
        {/* <BrandLogosColored /> */}

        {/* original section left intact in codebase but replaced here by user request */}
        <ScrollImageExpand />

        {/* Services Section */}
        <Services />

        {/* Scroll-driven Text Highlight Section */}
        <ScrollTextReveal />

     
        {/* Carousel Section */}
        <Carousel />
        
        {/* Stats Section */}
        {/* <Stats /> */}
        {/* Featured Case Studies */}
        <FeaturedWork />
        {/* Why Us Section */}
        {/* <ScrollTiltedZoomGallery /> */}

        <WhyUs />
        {/* Testimonials Slider */}
        <Testimonials />
        {/* Interactive Contact Banner */}
        <ContactBanner />
      </main>
    </div>
  )
}