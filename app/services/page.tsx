"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Film, Box, PenTool, Terminal, Globe, Share2, Compass } from "lucide-react"

const SERVICES_CATALOG = [
  {
    id: "cinematography",
    title: "Cinematography",
    tag: "CINEMA",
    image: "/bts-studio-rig.png",
    desc: "End-to-end commercial film execution, storyboarding, script development, and high-fidelity 4K & 6K cinema exports.",
    color: "#E38900",
    icon: Film,
  },
  {
    id: "cgi-animation",
    title: "CGI Animation",
    tag: "MOTION DESIGN",
    image: "/images/ai.png",
    desc: "Photorealistic 3D product renders, simulated physical dynamics, fluid rendering, and custom character design.",
    color: "#7C0170",
    icon: Box,
  },
  {
    id: "brand-design",
    title: "Branding & Design",
    tag: "IDENTITY",
    image: "/images/strategy.png",
    desc: "Custom corporate typography, visual identity systems, brand stories, and multi-format asset guidelines.",
    color: "#CD0140",
    icon: PenTool,
  },
  {
    id: "web-development",
    title: "Web Development",
    tag: "ENGINEERING",
    image: "/images/connectivity.png",
    desc: "Headless React web systems, secure hosting pipelines, fast Core Web Vitals, and conversion-optimized architectures.",
    color: "#E38900",
    icon: Terminal,
  },
  {
    id: "pr-management",
    title: "PR Management",
    tag: "INFLUENCE",
    image: "/images/seo.png",
    desc: "Authority reputation layout, syndication releases, editorial features, and targeted media outreach campaigns.",
    color: "#E38900",
    icon: Globe,
  },
  {
    id: "social-media",
    title: "Social Media",
    tag: "GROWTH",
    image: "/images/ads.png",
    desc: "Short-form video assets, organic distribution loops, paid campaign optimization, and account audits.",
    color: "#CD0140",
    icon: Share2,
  },
  {
    id: "dvc-marketing",
    title: "DVC Marketing",
    tag: "VIDEO ADS",
    image: "/services/carousel/dvc-carousel.jpg",
    desc: "YouTube/OTT strategy, video SEO, platform-specific cuts, and paid video promotion to maximize reach post-production.",
    color: "#E38900",
    icon: Compass,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
}

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#E38900]/30 selection:text-[#0A0A0A] overflow-x-clip">

      {/* Background Subtle Cyber grid (brand layout theme) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a03_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <main className="flex-grow pt-28 md:pt-36 pb-24 md:pb-36 relative z-10 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Header section */}
          <div className="flex flex-col items-center text-center mb-20 md:mb-28">
            <Badge
              variant="outline"
              className="mb-4 border-black/10 text-neutral-600 bg-white font-mono tracking-widest text-[10px] uppercase px-4 py-1.5"
            >
              EXPERTISE INDEX
            </Badge>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[#0A0A0A] leading-tight font-anton max-w-4xl">
              THE SERVICES <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                DIRECTORY.
              </span>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#0A0A0A]/60 font-sans max-w-xl font-semibold leading-relaxed">
              Explore our core capabilities, production pipelines, and technical specifications by choosing a specialized division below.
            </p>
          </div>

          {/* Staggered Grid of Service Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6"
          >
            {SERVICES_CATALOG.map((srv, idx) => {
              const IconComponent = srv.icon
              return (
                <Link key={srv.id} href={`/services/${srv.id}`} className="group flex">
                  <motion.div
                    variants={cardVariants}
                    whileHover={{
                      y: -8,
                      borderColor: srv.color,
                      boxShadow: `0 15px 35px -15px ${srv.color}33`,
                    }}
                    className="w-full bg-white border border-[#0a0a0a]/5 rounded-3xl p-6 transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-sm"
                  >
                    {/* Hover Glow Effect */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${srv.color} 0%, transparent 70%)`,
                      }}
                    />

                    <div>
                      {/* Top Row: Tag & Index */}
                      <div className="flex justify-between items-center mb-6">
                        <Badge
                          variant="outline"
                          className="border-black/5 text-[#0a0a0a]/50 font-mono tracking-wider text-[9px] uppercase px-2.5 py-1 bg-neutral-50/50"
                        >
                          {srv.tag}
                        </Badge>
                        <span className="font-anton text-lg text-neutral-200 group-hover:text-neutral-300 transition-colors">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Image Frame */}
                      <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-50 border border-black/5 relative mb-6">
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                        />
                      </div>

                      {/* Header & Icon */}
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-300"
                          style={{
                            borderColor: `${srv.color}20`,
                            backgroundColor: `${srv.color}05`,
                          }}
                        >
                          <IconComponent className="w-5 h-5" style={{ color: srv.color }} />
                        </div>
                        <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-[#0A0A0A] group-hover:text-[#E38900] transition-colors duration-300">
                          {srv.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-[#0a0a0a]/65 text-xs sm:text-sm font-sans leading-relaxed font-semibold mb-8">
                        {srv.desc}
                      </p>
                    </div>

                    {/* Bottom Action Trigger */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#0a0a0a]/5">
                      <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#0a0a0a]/40 group-hover:text-[#E38900] transition-colors uppercase">
                        Explore Department
                      </span>
                      <motion.div
                        className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center bg-neutral-50 group-hover:bg-[#E38900] group-hover:border-[#E38900] transition-all duration-300"
                      >
                        <ArrowRight className="w-4 h-4 text-[#0a0a0a]/60 group-hover:text-white transition-colors" />
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </motion.div>

        </div>
      </main>

    </div>
  )
}
