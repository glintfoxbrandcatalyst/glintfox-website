import React from "react"
import { ContactBanner } from "@/components/ContactBanner"
import { Badge } from "@/components/ui/badge"
import { MapPin, Mail, Phone } from "lucide-react"

export const metadata = {
  title: "Contact Us | Glintfox Brand Catalyst",
  description: "Get in touch with Glintfox Brand Catalyst to claim your complimentary growth and competitor strategy audit.",
}

export default function ContactPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Main Sections */}
      <main className="flex-grow pt-24 md:pt-32">
        
        {/* Sleek Dark Mode Contact Form */}
        <ContactBanner />

        {/* Embedded Map Section */}
        <section className="relative w-full  pb-20 md:pb-28 bg-[#FAF9F6] text-[#0A0A0A]overflow-hidden px-6">
          <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#00BAF5]/5 rounded-full blur-[100px] pointer-events-none z-0" />
          
          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Office Details */}
            <div className="col-span-1 lg:col-span-5 flex flex-col items-start">
              <Badge variant="outline" className="mb-6 border-black/10 bg-white text-[#0a0a0a]/60 font-mono tracking-widest text-[10px] uppercase">
                OUR HEADQUARTERS
              </Badge>
              <h2 className="text-3xl md:text-4xl font-black uppercase text-[#0A0A0A] tracking-tight leading-none font-anton mb-8">
                VISIT THE SUITE
              </h2>
              
              <div className="flex flex-col gap-4 w-full">
                {/* Address */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-black/5 hover:border-[#00BAF5]/30 hover:bg-neutral-50 transition-all duration-300 group shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-neutral-50 border border-black/5 flex items-center justify-center text-[#00BAF5] shrink-0 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(0,186,245,0.2)] transition-transform duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-1">Location</h4>
                    <p className="text-sm font-medium leading-relaxed text-[#0A0A0A]">
                      Z Signature By Z house, DHA Phase 6,<br />Karachi, Pakistan
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-black/5 hover:border-[#00BAF5]/30 hover:bg-neutral-50 transition-all duration-300 group shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-neutral-50 border border-black/5 flex items-center justify-center text-[#00BAF5] shrink-0 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(0,186,245,0.2)] transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-1">Inquiries</h4>
                    <a href="mailto:info@glintfoxbrandcatalyst.com" className="text-sm font-medium text-[#0A0A0A] hover:text-[#00BAF5] transition-colors">
                      info@glintfoxbrandcatalyst.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-black/5 hover:border-[#00BAF5]/30 hover:bg-neutral-50 transition-all duration-300 group shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-neutral-50 border border-black/5 flex items-center justify-center text-[#00BAF5] shrink-0 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(0,186,245,0.2)] transition-transform duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-1">Direct Line</h4>
                    <a href="tel:+923318999256" className="text-sm font-medium text-[#0A0A0A] hover:text-[#00BAF5] transition-colors">
                      +92 331 8999256
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Google Maps Iframe */}
            <div className="col-span-1 lg:col-span-7 w-full">
              <div className="relative w-full rounded-3xl overflow-hidden border border-black/5 bg-neutral-100 shadow-lg aspect-[16/10] md:aspect-[16/9]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.024484800418!2d67.04861199999999!3d24.794615099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33dfec5e9f5a5%3A0xde424a2802dfc3b4!2sZ%20Signature%20By%20Z%20house!5e0!3m2!1sen!2s!4v1781532475791!5m2!1sen!2s"
                  className="absolute inset-0 w-full h-full border-0 transition-opacity duration-300 hover:opacity-90"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  )
}
