"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { Check, Eye, PenTool, Briefcase, Award } from "lucide-react"
import brandDesignContent from "@/content/services/brand-design.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemePrimitives"

const {
  heroAndShowcase: HERO_SHOWCASE,
  coreDomains: CORE_DOMAINS,
  stats: STATS,
  cta: CTA,
} = brandDesignContent.sections

const PLUM_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(224,168,227,0.82) 38%, rgba(168,82,173,0.92) 72%, rgba(255,255,255,0.22) 100%)"
const PLUM_BADGE_CLASS = "border-[#a852ad]/60 bg-[#461248]/45 text-[#e0a8e3]"
const STAT_ICONS = [Briefcase, Award, Eye]

export default function BrandDesignPage() {
  const [expandedId, setExpandedId] = useState<string | null>("strategy")

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#a852ad]/40 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — STICKY SIDEBAR HERO + BORDERLESS SHOWCASE */}
        <section className="relative w-full pt-28 pb-24 md:py-32 px-6 bg-background">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(45% 45% at 14% 24%, rgba(168, 82, 173, 0.2) 0%, rgba(70, 18, 72, 0.14) 48%, transparent 75%)",
            }}
          />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
            {/* Left Sticky Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-start">
              <Badge variant="outline" className={`mb-6 font-mono tracking-widest text-[10px] uppercase ${PLUM_BADGE_CLASS}`}>
                {HERO_SHOWCASE.sidebar.badge}
              </Badge>

              <GrainHeading
                as="h1"
                gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
                stroke="0.75px rgba(255, 255, 255, 0.18)"
                className="whitespace-normal px-0 py-0 font-display font-black uppercase text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.92] tracking-tight"
                style={{
                  backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)`,
                  backgroundSize: "110px 110px, 100% 100%",
                  backgroundBlendMode: "multiply, normal",
                }}
              >
                {HERO_SHOWCASE.sidebar.headline.line1}
              </GrainHeading>

              <GrainHeading
                as="span"
                gradient={PLUM_GRADIENT}
                className="whitespace-normal px-0 py-0 font-display font-black uppercase text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.94] tracking-tight"
              >
                {HERO_SHOWCASE.sidebar.headline.outlined}
              </GrainHeading>

              <p className="mt-6 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans font-medium max-w-sm">
                {HERO_SHOWCASE.sidebar.description}
              </p>

              <div className="mt-8">
                <Button
                  variant="primary"
                  className="rounded-full bg-[#6d2470] text-white border-[#a852ad]/60 hover:bg-[#8b3a8f] font-bold px-8 py-4 cursor-pointer flex items-center gap-2"
                  onClick={() => (window.location.href = HERO_SHOWCASE.sidebar.cta.href)}
                >
                  {HERO_SHOWCASE.sidebar.cta.label} <PenTool className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Right Borderless Brand Showcase Cards (BTS Gallery style) */}
            <div className="lg:col-span-7 flex flex-col gap-12 md:gap-16 pl-0 lg:pl-6">
              {HERO_SHOWCASE.brandWork.map((work) => (
                <motion.div
                  key={work.title}
                  whileHover={{ y: -8, boxShadow: "0 20px 50px -12px rgba(168, 82, 173, 0.42)" }}
                  className="group relative rounded-3xl overflow-hidden bg-neutral-950 p-4 transition-all duration-300 flex flex-col"
                >
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-neutral-900">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-70" />
                    <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
                      {work.scope}
                    </span>
                  </div>

                  <div className="px-2 pb-2">
                    <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-white mb-2">
                      {work.title}
                    </h3>
                    <p className="text-foreground-secondary text-xs sm:text-sm font-sans leading-relaxed font-medium">
                      {work.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2 — CORE DOMAINS (GLASSY NOISY ACCORDIONS) */}
        <section className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-16 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${PLUM_BADGE_CLASS}`}>
                {CORE_DOMAINS.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={PLUM_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.75rem,4.4vw,3.5rem)]"
              >
                {CORE_DOMAINS.heading}
              </GrainHeading>
            </div>

            <div className="flex flex-col gap-4">
              {CORE_DOMAINS.items.map((item) => {
                const isOpen = expandedId === item.id
                return (
                  <GlassyNoiseCard key={item.id} accentHex="#a852ad" hoverLift={false} className="cursor-pointer select-none">
                    <div className="p-6 md:p-8" onClick={() => setExpandedId(isOpen ? null : item.id)}>
                      <div className="flex justify-between items-center gap-4">
                        <h3 className="font-display font-black text-base md:text-xl uppercase text-white tracking-wide flex items-center gap-3">
                          <Check className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "text-[#e0a8e3] scale-110" : "text-white/35"}`} />
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#e0a8e3]">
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
                            <p className="text-foreground-secondary text-xs md:text-sm font-sans leading-relaxed max-w-3xl font-medium">
                              {item.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </GlassyNoiseCard>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3 — GLASSY NOISY STATS */}
        <section className="relative w-full py-20 bg-background px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATS.items.map((stat, idx) => {
              const IconComp = STAT_ICONS[idx % STAT_ICONS.length]
              return (
                <GlassyNoiseCard key={stat.label} accentHex="#a852ad" className="p-8">
                  <div className="flex flex-col justify-between gap-6">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-foreground-muted uppercase flex items-center gap-2">
                      <IconComp className="w-4 h-4 text-[#e0a8e3]" /> {stat.category}
                    </span>
                    <div>
                      <span className="font-anton text-5xl font-black text-white">{stat.value}</span>
                      <p className="text-[10px] text-foreground-muted font-sans font-bold uppercase mt-1.5 tracking-widest">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </GlassyNoiseCard>
              )
            })}
          </div>
        </section>

        {/* SECTION 4 — CTA */}
        <ServiceCtaSection
          badge={CTA.badge}
          heading={CTA.heading}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="168, 82, 173"
          gradient={PLUM_GRADIENT}
          badgeClassName={PLUM_BADGE_CLASS}
          buttonClassName="bg-[#6d2470] text-white border-[#a852ad]/60 hover:bg-[#8b3a8f]"
        />
      </main>
    </div>
  )
}
