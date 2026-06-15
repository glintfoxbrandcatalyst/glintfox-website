"use client"

import React, { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Eye, PenTool, LayoutTemplate, Briefcase, Award } from "lucide-react"

const BRAND_WORK = [
  {
    title: "Nova Retail Group",
    scope: "Visual System, Packaging, Story",
    desc: "A complete overhaul of Nova's premium retail identity, featuring dynamic typographic lockups, sustainable high-end packaging designs, and a cohesive tone-of-voice manual.",
    image: "/images/nova.png"
  },
  {
    title: "Apex Ventures",
    scope: "Brand Architecture & Web Assets",
    desc: "Designed an authoritative visual framework for a modern venture firm. Included custom logomarks, stationery layouts, and interactive brand presentation slide decks.",
    image: "/images/connectivity.png"
  },
  {
    title: "Signature Stays",
    scope: "Identity, Signage, Spatial Design",
    desc: "High-end brand implementation for a boutique luxury resort brand. Standardized signature logos, custom metal signage templates, and room visual collateral.",
    image: "/images/signature_stays.png"
  }
]

const BREAKDOWN_ITEMS = [
  {
    id: "strategy",
    title: "Brand Strategy & Positioning",
    desc: "We analyze your competitive landscape, define your target personas, and establish your brand voice. This creates an unshakeable narrative baseline before design begins."
  },
  {
    id: "identity",
    title: "Visual Identity Systems",
    desc: "Bespoke wordmarks, primary logomarks, curated typographic families, and harmonious color palettes designed to build recognition across digital, print, and physical mediums."
  },
  {
    id: "collateral",
    title: "Brand Collateral & Rollouts",
    desc: "Deploying your design system across operational touchpoints: stationery, high-end packaging, marketing templates, slide decks, and corporate document architectures."
  },
  {
    id: "guidelines",
    title: "Digital Brand Guidelines",
    desc: "A living, accessible web-based brand bible detailing rules for spacing, contrast, typography usage, and code-based logo implementations for developers."
  }
]

export default function BrandDesignPage() {
  const [expandedId, setExpandedId] = useState<string | null>("strategy")

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#7C0170]/30 selection:text-[#0A0A0A] overflow-x-clip">
      <Navbar />

      <main className="flex-grow pt-16 md:pt-20">
        {/* Sticky Sidebar Split Hero */}
        <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-start">
              <Badge variant="accent" className="mb-6 bg-neutral-900 text-white">
                Branding & Design
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-none text-[#0A0A0A]">
                Create Identity. <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                  Rule Visuals.
                </span>
              </h1>

              <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/70 leading-relaxed font-sans font-semibold max-w-sm">
                We design premium visual identity systems that translate business strategies into memorable visual legacies. No templates, no shortcuts. Just pure strategic art direction.
              </p>

              <div className="mt-8">
                <Button 
                  variant="primary"
                  className="bg-[#0A0A0A] text-white hover:bg-transparent hover:text-[#0A0A0A]"
                  onClick={() => window.location.href = "/contact"}
                >
                  Initiate Design Audit <PenTool className="w-4 h-4 text-[#00BAF5]" />
                </Button>
              </div>
            </div>

            {/* Right Scrollable Content (Case Studies) */}
            <div className="lg:col-span-7 flex flex-col gap-16 md:gap-24 pl-0 lg:pl-6">
              {BRAND_WORK.map((work, idx) => (
                <div key={idx} className="group flex flex-col">
                  {/* Photo frame */}
                  <div className="w-full aspect-[16/10] rounded-3xl overflow-hidden bg-neutral-100 border border-[#0A0A0A]/5 relative shadow-md">
                    <img 
                      src={work.image} 
                      alt={work.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-6 flex justify-between items-baseline border-b border-[#0A0A0A]/10 pb-4">
                    <h3 className="font-display font-black text-lg sm:text-xl uppercase text-[#0A0A0A]">
                      {work.title}
                    </h3>
                    <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-[#0A0A0A]/40 font-sans uppercase">
                      {work.scope}
                    </span>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm text-[#0A0A0A]/60 leading-relaxed font-sans font-semibold">
                    {work.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accordion / Expanding Service Breakdown */}
        <section className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-neutral-800 bg-neutral-900">
                Core Domains
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                How We Architect Brands
              </h2>
            </div>

            {/* Expanding List Cards */}
            <div className="flex flex-col gap-4">
              {BREAKDOWN_ITEMS.map((item) => {
                const isOpen = expandedId === item.id
                return (
                  <div 
                    key={item.id}
                    className="border border-neutral-800 rounded-3xl p-6 md:p-8 bg-neutral-900/60 overflow-hidden cursor-pointer select-none transition-colors duration-300 hover:bg-neutral-900"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-display font-black text-base md:text-xl uppercase text-white tracking-wide flex items-center gap-3">
                        <Check className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "text-[#E38900] scale-110" : "text-neutral-500"}`} />
                        {item.title}
                      </h3>
                      <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#00BAF5]">
                        {isOpen ? "Collapse" : "Expand"}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-neutral-400 text-xs md:text-sm font-sans leading-relaxed max-w-3xl font-semibold">
                            {item.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Swiss Grid Stats */}
        <section className="relative w-full bg-[#FAF9F6] border-t border-black/5 py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 border-l border-r border-[#0A0A0A]/10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0A0A0A]/10">
            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase font-sans flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#00BAF5]" /> Portfolio Assets
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-[#0A0A0A]">35+</span>
                <p className="text-[10px] text-[#0A0A0A]/60 font-sans font-bold uppercase mt-1">Identities Registered</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase font-sans flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#E38900]" /> Visual Quality
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-[#0A0A0A]">100%</span>
                <p className="text-[10px] text-[#0A0A0A]/60 font-sans font-bold uppercase mt-1">Custom Typography</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase font-sans flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#CD0140]" /> Industry Authority
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-[#0A0A0A]">8.4x</span>
                <p className="text-[10px] text-[#0A0A0A]/60 font-sans font-bold uppercase mt-1">Logo recognition factor</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Minimal Typography Block */}
        <section className="relative w-full py-28 md:py-40 bg-[#FAF9F6] border-t border-black/5 text-center px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <Badge variant="outline" className="mb-6 border-black/10 text-neutral-600">Let's Design</Badge>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase text-[#0A0A0A] tracking-tighter leading-none">
              SHAPE YOUR BRAND <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                LEGACY TODAY.
              </span>
            </h2>
            <p className="mt-8 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-md font-semibold leading-relaxed">
              Partner with our award-winning identity unit. We design modern brand identities built to dominate tomorrow's markets.
            </p>
            <div className="mt-12">
              <Button 
                variant="primary" 
                className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Launch Brand Discovery <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
