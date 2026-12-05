"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Eye, PenTool, LayoutTemplate, Briefcase, Award } from "lucide-react"

const BRAND_WORK = [
  {
    title: "Brand Strategy",
    scope: "Purpose, positioning and personality",
    desc: "Where ideas, research and creative direction come together to establish a clear brand vision and define the thinking behind the identity.",
    image: "/Brand_strategy.jpeg"
  }, 
  {
    title: "Visual Identity",
    scope: "Logos, typography and visual language",
    desc: "Distinctive visual systems that give a brand its own personality, shaping the face and visual language of its identity.",
    image: "/visual_identity.jpeg"
  },
  {
    title: "Brand Experience",
    scope: "Packaging, digital and brand applications",
    desc: "Taking the identity beyond the logo and into every brand interaction, bringing it to life across packaging, digital platforms, and brand applications.",
    image: "/brand_experience.jpeg"
  }
]

const BREAKDOWN_ITEMS = [
  {
    id: "strategy",
    title: "Brand Strategy & Positioning",
    desc: "Understand the brand's purpose, audience, market, competitors, and positioning. Establish a clear strategic foundation that defines what the business stands for and why customers should choose it."
  },
  {
    id: "identity",
    title: "Brand Personality & Direction",
    desc: "Define the brand's character, values, voice, and creative direction. Establish a distinctive personality that shapes how the brand communicates, connects with its audience, and expresses itself."
  },
  {
    id: "collateral",
    title: "Visual Identity Systems",
    desc: "Develop a cohesive visual language through logos, typography, colours, graphic elements, and imagery. Create a recognizable identity that communicates the brand's character across every visual touchpoint."
  },
  {
    id: "guidelines",
    title: "Brand Applications & Guidelines",
    desc: "Bring the identity into everyday use through packaging, stationery, digital assets, and marketing materials. Establish clear guidelines to maintain visual consistency across all brand communications."
  }
]

export default function BrandDesignPage() {
  const [expandedId, setExpandedId] = useState<string | null>("strategy")

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#461248]/50 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* Sticky Sidebar Split Hero */}
        <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="pointer-events-none absolute -top-10 left-0 h-[420px] w-[420px] rounded-full bg-[#461248]/45 blur-[140px]" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
            {/* Left Sticky Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-start">
              <Badge variant="outline" className="mb-6 border-[#8b3a8f]/50 bg-[#461248]/40 text-[#e0a8e3]">
                Branding & Design
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-none text-foreground">
                Create Identity. <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #b565b9" }}>
                  Define Difference.
                </span>
              </h1>

              <p className="mt-6 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans font-medium max-w-sm">
                We transform business ideas into distinctive brands through strategic thinking, original creative direction, and purposeful design. Every identity is built to express its own character and stand apart.
              </p>

              <div className="mt-8">
                <Button
                  variant="primary"
                  className="bg-[#461248] text-white border-[#8b3a8f]/60 hover:bg-[#5e1a61] hover:border-[#b565b9] hover:text-white"
                  onClick={() => window.location.href = "/contact"}
                >
                  Initiate Design Audit <PenTool className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Right Scrollable Content (Case Studies) */}
            <div className="lg:col-span-7 flex flex-col gap-16 md:gap-24 pl-0 lg:pl-6">
              {BRAND_WORK.map((work, idx) => (
                <div key={idx} className="group flex flex-col">
                  {/* Photo frame */}
                  <div className="w-full aspect-[16/10] rounded-3xl overflow-hidden bg-surface border border-border relative shadow-xl">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-6 flex justify-between items-baseline border-b border-border pb-4">
                    <h3 className="font-display font-black text-lg sm:text-xl uppercase text-foreground">
                      {work.title}
                    </h3>
                    <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-foreground-muted font-sans uppercase">
                      {work.scope}
                    </span>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm text-foreground-secondary leading-relaxed font-sans font-medium">
                    {work.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accordion / Expanding Service Breakdown */}
        <section className="relative w-full py-24 md:py-36 bg-[#120714] text-white overflow-hidden border-t border-[#461248]/50">
          <div className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-[#461248]/45 blur-[130px]" />
          <div className="max-w-5xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-[#8b3a8f]/40 bg-[#461248]/45 text-[#e0a8e3]">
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
                    className="border border-[#461248]/70 rounded-3xl p-6 md:p-8 bg-[#1b0b1d]/80 overflow-hidden cursor-pointer select-none transition-colors duration-300 hover:bg-[#461248]/40"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-display font-black text-base md:text-xl uppercase text-white tracking-wide flex items-center gap-3">
                        <Check className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "text-[#d580da] scale-110" : "text-neutral-500"}`} />
                        {item.title}
                      </h3>
                      <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#d580da]">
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
        <section className="relative w-full bg-background-elevated border-t border-border py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 border-l border-r border-[#461248]/50 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#461248]/50">
            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-foreground-muted uppercase font-sans flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#c86dd7]" /> Portfolio Assets
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-foreground">35+</span>
                <p className="text-[10px] text-foreground-muted font-sans font-bold uppercase mt-1">Identities Registered</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-foreground-muted uppercase font-sans flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#c86dd7]" /> Visual Quality
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-foreground">100%</span>
                <p className="text-[10px] text-foreground-muted font-sans font-bold uppercase mt-1">Custom Typography</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-foreground-muted uppercase font-sans flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#c86dd7]" /> Industry Authority
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-foreground">8.4x</span>
                <p className="text-[10px] text-foreground-muted font-sans font-bold uppercase mt-1">Logo recognition factor</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Minimal Typography Block */}
        <section className="relative w-full py-28 md:py-40 bg-background border-t border-border text-center px-6 overflow-hidden">
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#461248]/45 blur-[130px]" />
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <Badge variant="outline" className="mb-6 border-[#8b3a8f]/50 bg-[#461248]/40 text-[#e0a8e3]">LET&apos;S CREATE SOMETHING DISTINCTIVE</Badge>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase text-foreground tracking-tighter leading-none">
              Ready to Be Recognized?
            </h2>
            <p className="mt-8 text-sm md:text-base text-foreground-secondary font-sans max-w-md font-medium leading-relaxed">
              Your brand deserves an identity that feels original, communicates with purpose, and stands apart. Let&apos;s build a visual presence that people remember.
            </p>
            <div className="mt-12">
              <Button
                variant="primary"
                className="bg-[#461248] text-white border-[#8b3a8f]/60 hover:bg-[#5e1a61] hover:border-[#b565b9] hover:text-white"
                onClick={() => window.location.href = "/contact"}
              >
                Let&apos;s Talk <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
