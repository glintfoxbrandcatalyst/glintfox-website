"use client"
import React, { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"

const PROJECTS = [
  {
    image: "/images/signature_stays.png",
    title: "Curated Homes. Seamless Stays.",
    category: "Luxury Hospitality",
    pills: ["Signature stays", "Curated Homes", "Seamless Stays"],
    headerText: "Signature",
    headerType: "script",
    description: "Setting a new benchmark for private luxury bookings through elevated digital interface design and brand positioning.",
    link: "#",
  },
  {
    image: "/images/connectivity.png",
    title: "Future of Digital Connectivity",
    category: "Telecom & Tech",
    pills: ["Connectivity", "Innovation", "Next-Gen Tech"],
    headerText: "CONNECTIVITY",
    headerType: "sans",
    description: "Building fast, interactive web layers and growth systems for high-performance communication networks.",
    link: "#",
  },
  {
    image: "/images/ns_farms.png",
    title: "Where Every Sunrise Begins with a Promise.",
    category: "Sustainable Agriculture",
    pills: ["Sustainability", "Organic", "NS Farms"],
    headerText: "NS FARMS",
    headerType: "logo",
    description: "Empowering ecological farming brands with high-fidelity storytelling and digital traceability campaigns.",
    link: "#",
  },
]

export function FeaturedWork() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      id="work"
      className="relative w-full py-14 md:py-26 bg-[#FAF9F6] border-t border-[#0A0A0A]/5 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <Badge variant="accent" className="mb-4">
            Featured Cases
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Featured Cases. <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              Our Most Recent Work.
            </span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-[#0A0A0A]/70 leading-relaxed font-sans max-w-xl">
            Our most recent cases will be displayed over here. Hover over each card to explore details.
          </p>
        </div>

        {/* Horizontal Accordion Layout */}
        <div className="flex flex-col md:flex-row gap-6 w-full md:h-[620px] items-stretch">
          {PROJECTS.map((proj, idx) => {
            const isHovered = hoveredIndex === idx
            const flexGrow = hoveredIndex === null
              ? 1
              : isHovered
                ? 2.2
                : 0.6

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative rounded-[32px] overflow-hidden cursor-pointer transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] select-none bg-[#0A0A0A] border border-[#0A0A0A]/5 shadow-sm flex flex-col group h-[480px] md:h-full flex-none md:[flex-grow:var(--fg)] md:flex-shrink md:basis-0`}
                style={{
                  "--fg": flexGrow,
                  willChange: "flex-grow",
                } as React.CSSProperties}
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    priority={idx === 0}
                  />
                  {/* Bottom Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent z-1 pointer-events-none" />
                  {/* Top Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent z-1 pointer-events-none" />
                  {/* Active Hover Accent Overlay */}
                  <div className="absolute inset-0 bg-[#6366F1]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-1 pointer-events-none" />
                </div>

                {/* Top Header Row */}
                <div className="w-full p-6 md:p-8 flex justify-between items-start z-10 pointer-events-none shrink-0">
                  <div className="drop-shadow-md">
                    {proj.headerType === "script" && (
                      <span className="font-serif italic capitalize text-white text-3xl md:text-4.5xl font-light">
                        {proj.headerText}
                      </span>
                    )}
                    {proj.headerType === "sans" && (
                      <span className="font-display font-black text-white/95 text-lg md:text-xl tracking-widest uppercase">
                        {proj.headerText}
                      </span>
                    )}
                    {proj.headerType === "logo" && (
                      <div className="flex items-center gap-2 text-white/90">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="5" />
                          <path d="M12 1v3M12 20v3M4 12H1M23 12h-3M19.78 4.22l-2.12 2.12M6.34 17.66l-2.12 2.12M19.78 19.78l-2.12-2.12M6.34 6.34L4.22 8.46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <span className="font-sans font-bold tracking-widest text-sm uppercase">{proj.headerText}</span>
                      </div>
                    )}
                  </div>

                  {/* Floating Action Button */}
                  <div className="pointer-events-auto">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#0A0A0A] shadow-md group-hover:bg-accent-hover group-hover:text-white group-hover:scale-105 transition-[background-color,transform] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="mt-auto p-6 md:p-8 z-10 flex flex-col items-start gap-4 pointer-events-none">
                  {/* Pills Row */}
                  <div className="flex flex-wrap gap-2">
                    {proj.pills.map((pill, pIdx) => {
                      const isFirst = pIdx === 0
                      return (
                        <span
                          key={pIdx}
                          className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border border-white/10 bg-white/10 backdrop-blur-md text-white transition-all duration-500 whitespace-nowrap ${isFirst || isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 pointer-events-none max-md:opacity-100 max-md:translate-x-0 max-md:pointer-events-auto"
                            }`}
                        >
                          {pill}
                        </span>
                      )
                    })}
                  </div>

                  {/* Title & Description Column */}
                  <div className="relative w-full overflow-hidden">
                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-black uppercase text-white leading-tight tracking-tight max-w-[95%] drop-shadow-md">
                      {proj.title}
                    </h3>

                    {/* Expandable Text Body */}
                    <div
                      className={`transition-[max-height,opacity,transform,margin-top] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${isHovered
                          ? "max-h-[150px] opacity-90 mt-3 translate-y-0"
                          : "max-h-0 opacity-0 mt-0 translate-y-2 pointer-events-none max-md:max-h-[150px] max-md:opacity-90 max-md:mt-3 max-md:translate-y-0 max-md:pointer-events-auto"
                        }`}
                      style={{ willChange: "max-height, opacity, transform" }}
                    >
                      <p className="text-sm md:text-base text-white/75 font-sans leading-relaxed max-w-lg drop-shadow-sm">
                        {proj.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
