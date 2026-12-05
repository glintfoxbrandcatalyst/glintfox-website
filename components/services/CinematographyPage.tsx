"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Film, Video, Radio, Sliders, Camera } from "lucide-react"

// Import custom extracted cinematography components
import CameraHero from "@/components/cinematography/CameraHero"
import ProcessTimeline from "@/components/cinematography/ProcessTimeline"
import BtsGallery from "@/components/cinematography/BtsGallery"

const HEADING_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const WHAT_WE_SHOOT_CARDS = [
  {
    icon: Sparkles,
    title: "Product Shoots",
    desc: "Professional product cinematography highlighting design, features and overall presentation.",
    color: "#AB3200",
  },
  {
    icon: Film,
    title: "Brand Ads",
    desc: "High-impact narrative commercials crafted to scale brand equity.",
    color: "#AB3200",
  },
  {
    icon: Video,
    title: "Social Content",
    desc: "Authentic, engaging digital assets optimized for platform audiences.",
    color: "#e05a24",
  },
  {
    icon: Radio,
    title: "Event Coverage",
    desc: "High-fidelity coverage capturing key moments, speakers and energy.",
    color: "#AB3200",
  },
  {
    icon: Sliders,
    title: "Testimonial Videos",
    desc: "Credibility-building stories filmed on-site to earn prospect trust.",
    color: "#AB3200",
  },
  {
    icon: Camera,
    title: "Reels & Shorts",
    desc: "Snappy, vertical-first visual hooks engineered for modern attention.",
    color: "#e05a24",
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
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#AB3200]/40 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — HERO */}
        <CameraHero />

        {/* SECTION 2 — WHAT WE SHOOT */}
        <section className="relative w-full py-24 md:py-36 bg-background px-6 overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[340px] w-[520px] rounded-full bg-[#AB3200]/20 blur-[130px]" />
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section Header */}
            <div className="flex flex-col items-center text-center mb-16 md:mb-24">
              <Badge
                variant="outline"
                className="mb-4 border-[#AB3200]/60 bg-[#AB3200]/20 text-[#ff8b5c] font-mono tracking-widest text-[10px] uppercase"
              >
                DELIVERABLES
              </Badge>
            <h2
            className="inline-block whitespace-nowrap px-3 py-1 text-[clamp(1.6rem,4.5vw,3.75rem)] font-black uppercase tracking-tight leading-tight font-anton bg-clip-text text-transparent drop-shadow-[0_12px_32px_rgba(171,50,0,0.4)]"
            style={{
              backgroundImage: `${HEADING_GRAIN_URI}, linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(255,152,102,0.72) 38%, rgba(171,50,0,0.9) 72%, rgba(255,255,255,0.22) 100%)`,
              backgroundSize: "140px 140px, 100% 100%",
              backgroundBlendMode: "overlay, normal",
              WebkitTextStroke: "1px rgba(255, 255, 255, 0.28)",
            }}
          >
            COMPREHENSIVE FILM ASSETS
          </h2>
              <p className="mt-4 text-xs sm:text-sm text-foreground-secondary font-sans max-w-md font-medium leading-relaxed">
                We equip your brand with a highly diversified asset bundle optimized for web heroes, TV spots, paid ads and social feeds.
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
                const hoverColor = card.color === "#E38900" ? "#3A82A4" : card.color
                return (
                  <motion.div
                    key={idx}
                    variants={cardVariants}
                    whileHover={{
                      y: -6,
                      borderColor: hoverColor,
                      boxShadow: `0 16px 38px -15px ${hoverColor}40`,
                    }}
                    className="p-8 rounded-3xl bg-surface/90 border border-border transition-all duration-300 relative group overflow-hidden shadow-lg"
                  >
                    {/* Hover ambient color glow in background */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-[0.07] transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${hoverColor} 0%, transparent 70%)`,
                      }}
                    />

                    <div className="flex justify-between items-start mb-6">
                      {/* Icon wrapper */}
                      <div className="w-12 h-12 rounded-2xl bg-surface-glass border border-border flex items-center justify-center transition-colors group-hover:border-border-strong">
                        <IconComp className="w-5 h-5" style={{ color: card.color }} />
                      </div>

                      {/* Index display */}
                      <span className="font-anton text-lg text-foreground-subtle group-hover:text-foreground-muted transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display font-black text-base md:text-lg uppercase text-foreground mb-2 tracking-wide group-hover:text-accent-hover transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-foreground-secondary text-xs font-sans leading-relaxed font-medium">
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

        {/* SECTION 4 — BEHIND THE LENS */}
        <BtsGallery />

        {/* SECTION 5 — CTA BANNER */}
        <section className="relative w-full py-28 md:py-36 bg-background border-t border-[#AB3200]/30 overflow-hidden px-6 text-center">
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#AB3200]/25 blur-[130px]" />
          {/* Subtle noise/grain texture overlay */}
          <div
            className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none mix-blend-overlay"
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
              variant="outline"
              className="mb-6 border-[#AB3200]/60 bg-[#AB3200]/20 text-[#ff8b5c] font-mono tracking-widest text-[10px] uppercase"
            >
              LET&apos;S COLLABORATE
            </Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-foreground tracking-tight leading-tight font-anton">
              Got a Story Worth Telling?
            </h2>
            <p className="mt-6 text-sm md:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
              Bring your next campaign, product, or brand story to the screen. Let&apos;s turn your vision into a cinematic production that captures attention, sparks interest and leaves a lasting impression.
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="rounded-full bg-[#AB3200] text-white border-[#AB3200] hover:bg-[#c93e06] hover:border-[#e05a24] hover:text-white font-bold px-8 py-4 cursor-pointer flex items-center gap-2"
                onClick={() => {
                  window.location.href = "/contact"
                }}
              >
                Let&apos;s Talk <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}
