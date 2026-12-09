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
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import cinematographyContent from "@/content/services/cinematography.json"

const { whatWeShoot: WHAT_WE_SHOOT, cta: CTA } = cinematographyContent.sections

const CARD_ICONS = [Sparkles, Film, Video, Radio, Sliders, Camera]
const CARD_COLORS = ["#AB3200", "#AB3200", "#e05a24", "#AB3200", "#AB3200", "#e05a24"]

const WHAT_WE_SHOOT_CARDS = WHAT_WE_SHOOT.cards.map((card, idx) => ({
  icon: CARD_ICONS[idx % CARD_ICONS.length],
  title: card.title,
  desc: card.description,
  color: CARD_COLORS[idx % CARD_COLORS.length],
}))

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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 42% at 50% 6%, rgba(171, 50, 0, 0.2) 0%, rgba(171, 50, 0, 0.06) 45%, transparent 72%)",
            }}
          />
          {/* Top fade overlay to blend smoothly from hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32 md:h-44"
            style={{
              background:
                "linear-gradient(to bottom, var(--background) 0%, rgba(5, 5, 7, 0.75) 42%, transparent 100%)",
            }}
          />
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section Header */}
            <div className="flex flex-col items-center text-center mb-16 md:mb-24">
              <Badge
                variant="outline"
                className="mb-4 border-[#AB3200]/60 bg-[#AB3200]/20 text-[#ff8b5c] font-mono tracking-widest text-[10px] uppercase"
              >
                {WHAT_WE_SHOOT.badge}
              </Badge>
              <GrainHeading>{WHAT_WE_SHOOT.heading}</GrainHeading>
              <p className="mt-4 text-xs sm:text-sm text-foreground-secondary font-sans max-w-md font-medium leading-relaxed">
                {WHAT_WE_SHOOT.description}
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
                      boxShadow: `0 22px 54px -12px ${hoverColor}45, inset 0 1px 0 rgba(255,255,255,0.28)`,
                    }}
                    className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/45 md:backdrop-blur-xl shadow-[0_18px_46px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 relative group overflow-hidden"
                  >
                    {/* Subtle ember glass refraction glow */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-65 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(68% 72% at 6% 4%, ${hoverColor}24 0%, transparent 72%), radial-gradient(50% 60% at 96% 100%, ${hoverColor}16 0%, transparent 72%)`,
                      }}
                    />

                    {/* Analog noisy grain texture */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.26] mix-blend-overlay"
                      style={{
                        backgroundImage: HEADING_GRAIN_URI,
                        backgroundRepeat: "repeat",
                        backgroundSize: "165px 165px",
                      }}
                    />

                    {/* Top glass specular highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />

                    <div className="relative z-10 flex justify-between items-start mb-6">
                      {/* Icon wrapper */}
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors group-hover:border-white/30">
                        <IconComp className="w-5 h-5" style={{ color: card.color }} />
                      </div>

                      {/* Index display */}
                      <span className="font-anton text-lg text-foreground-subtle group-hover:text-foreground-muted transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="relative z-10 font-display font-black text-base md:text-lg uppercase text-foreground mb-2 tracking-wide group-hover:text-[var(--brand-ember)] transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="relative z-10 text-foreground-secondary text-xs font-sans leading-relaxed font-medium">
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
        <section className="relative w-full py-28 md:py-36 bg-background px-6 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(42% 48% at 50% 50%, rgba(171, 50, 0, 0.24) 0%, rgba(171, 50, 0, 0.08) 45%, transparent 75%)",
            }}
          />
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
              {CTA.badge}
            </Badge>
            <GrainHeading>{CTA.heading}</GrainHeading>
            <p className="mt-6 text-sm md:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
              {CTA.description}
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="rounded-full bg-[#AB3200] text-white border-[#AB3200] hover:bg-[#c93e06] hover:border-[#e05a24] hover:text-white font-bold px-8 py-4 cursor-pointer flex items-center gap-2"
                onClick={() => {
                  window.location.href = CTA.button.href
                }}
              >
                {CTA.button.label} <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}
