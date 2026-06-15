"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Film, Video, Radio, Sliders, Camera } from "lucide-react"

// Import custom extracted cinematography components
import CameraHero from "@/components/cinematography/CameraHero"
import ProcessTimeline from "@/components/cinematography/ProcessTimeline"
import StatCounter from "@/components/cinematography/StatCounter"

const WHAT_WE_SHOOT_CARDS = [
  {
    icon: Sparkles,
    title: "Product Shoots",
    desc: "Macro-cinematography focusing on product details and design aesthetics.",
    color: "#E38900",
  },
  {
    icon: Film,
    title: "Brand Ads",
    desc: "High-impact narrative commercials crafted to scale brand equity.",
    color: "#00BAF5",
  },
  {
    icon: Video,
    title: "Social Content",
    desc: "Authentic, engaging digital assets optimized for platform audiences.",
    color: "#CD0140",
  },
  {
    icon: Radio,
    title: "Event Coverage",
    desc: "High-fidelity coverage capturing key moments, speakers, and energy.",
    color: "#00BAF5",
  },
  {
    icon: Sliders,
    title: "Testimonial Videos",
    desc: "Credibility-building stories filmed on-site to earn prospect trust.",
    color: "#E38900",
  },
  {
    icon: Camera,
    title: "Reels & Shorts",
    desc: "Snappy, vertical-first visual hooks engineered for modern attention.",
    color: "#CD0140",
  },
]

// Stagger variants for What We Shoot cards
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function CinematographyClient() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0a0a0a] text-white selection:bg-[#00BAF5]/30 selection:text-white overflow-x-clip">
      <main className="flex-grow pt-16 md:pt-20">
        {/* SECTION 1 — HERO */}
        <CameraHero />

        {/* SECTION 2 — WHAT WE SHOOT */}
        <section className="relative w-full py-24 md:py-36 bg-[#0a0a0a] border-t border-neutral-900 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="flex flex-col items-center text-center mb-16 md:mb-24">
              <Badge
                variant="dark"
                className="mb-4 border-neutral-800 bg-neutral-900 text-white font-mono tracking-widest text-[10px] uppercase"
              >
                DELIVERABLES
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight font-anton max-w-2xl">
                COMPREHENSIVE FILM ASSETS
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-neutral-450 font-sans max-w-md font-semibold leading-relaxed">
                We equip your brand with a highly diversified asset bundle optimized for web heroes, TV spots, paid ads, and social feeds.
              </p>
            </div>

            {/* Staggered Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {WHAT_WE_SHOOT_CARDS.map((card, idx) => {
                const IconComp = card.icon
                return (
                  <motion.div
                    key={idx}
                    variants={cardVariants}
                    whileHover={{
                      y: -6,
                      borderColor: card.color,
                      boxShadow: `0 10px 30px -15px ${card.color}33`,
                    }}
                    className="p-8 rounded-3xl bg-[#111] border border-neutral-850 transition-all duration-300 relative group overflow-hidden"
                  >
                    {/* Hover ambient color glow in background */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-[0.02] transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${card.color} 0%, transparent 70%)`,
                      }}
                    />

                    <div className="flex justify-between items-start mb-6">
                      {/* Icon wrapper */}
                      <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center transition-colors group-hover:border-neutral-750">
                        <IconComp className="w-5 h-5" style={{ color: card.color }} />
                      </div>
                      
                      {/* Index display */}
                      <span className="font-anton text-lg text-neutral-800 group-hover:text-neutral-700 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display font-black text-base md:text-lg uppercase text-white mb-2 tracking-wide group-hover:text-[#00BAF5] transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-neutral-400 text-xs font-sans leading-relaxed font-semibold">
                      {card.desc}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* SECTION 3 — OUR PROCESS */}
        <ProcessTimeline />

        {/* SECTION 4 — WHY GLINT FOX */}
        <StatCounter />

        {/* SECTION 5 — CTA BANNER */}
        <section className="relative w-full py-28 md:py-36 bg-[#0a0a0a] border-t border-neutral-900 overflow-hidden px-6 text-center">
          {/* Subtle noise/grain texture overlay */}
          <div
            className="absolute inset-0 z-0 opacity-[0.035] pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
          >
            <Badge
              variant="dark"
              className="mb-6 border-neutral-800 bg-neutral-900 text-white font-mono tracking-widest text-[10px] uppercase"
            >
              LET'S COLLABORATE
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight leading-tight font-anton">
              Ready to shoot something great?
            </h2>
            <p className="mt-6 text-sm md:text-base text-neutral-450 font-sans max-w-xl font-semibold leading-relaxed">
              Let's talk about your next brand film. Partner with our elite cinematography division and command industry attention.
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="bg-white text-[#0a0a0a] border-white hover:bg-neutral-200 rounded-full font-bold px-8 py-4 cursor-pointer flex items-center gap-2"
                onClick={() => {
                  window.location.href = "/contact"
                }}
              >
                Let's Talk <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}
