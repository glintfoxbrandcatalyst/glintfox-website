import React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { ContactBanner } from "@/components/ContactBanner"
import { Footer } from "@/components/layout/Footer"

export const metadata = {
  title: "Contact Us | Glintfox Brand Catalyst",
  description: "Get in touch with Glintfox Brand Catalyst to claim your complimentary growth and competitor strategy audit.",
}

export default function ContactPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0A0A0A] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Floating Navbar */}
      <Navbar />
      
      {/* Main Sections */}
      <main className="flex-grow pt-24 md:pt-32">
        {/* Sleek Dark Mode Contact Form */}
        <ContactBanner />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
