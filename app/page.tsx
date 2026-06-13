import React from "react"
import { Navbar } from "@/components/layout/Navbar"
// import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { Stats } from "@/components/Stats"
import { FeaturedWork } from "@/components/FeaturedWork"
import { WhyUs } from "@/components/WhyUs"
import { Testimonials } from "@/components/Testimonials"
import { ContactBanner } from "@/components/ContactBanner"
import { Footer } from "@/components/layout/Footer"
import Hero from "@/components/Hero"
import Carousel from "@/components/Carousel"
import ScrollImageExpand from "@/components/ScrollImageExpand"
import ScrollTiltedZoomGallery from "@/components/ScrollTiltedZoomGallery"
import ScrollTextReveal from "@/components/ScrollTextReveal"
import OurStory from "@/components/OurStory"


export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Floating Navbar */}
      <Navbar />
      {/* Main Sections */}
      <main className="flex-grow">

        
        {/* Hero Section */}
        <Hero />
        {/* original section left intact in codebase but replaced here by user request */}
        <ScrollImageExpand />

        {/* Services Section */}
        <Services />

        {/* Scroll-driven Text Highlight Section */}
        <ScrollTextReveal />

        {/* Our Story Pinned Reveal Section */}
        <OurStory />

        {/* Carousel Section */}
        <Carousel />
        
        {/* Stats Section */}
        {/* <Stats /> */}
        {/* Featured Case Studies */}
        <FeaturedWork />
        {/* Why Us Section */}
        <ScrollTiltedZoomGallery />

        <WhyUs />
        {/* Testimonials Slider */}
        <Testimonials />
        {/* Interactive Contact Banner */}
        <ContactBanner />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  )
}