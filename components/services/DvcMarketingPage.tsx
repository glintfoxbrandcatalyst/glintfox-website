"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { PlayCircle, TrendingUp, BarChart3, Quote, Sparkles } from "lucide-react"
import dvcContent from "@/content/services/dvc-marketing.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemePrimitives"

const {
  hero: HERO,
  showcase: SHOWCASE,
  capabilities: CAPABILITIES,
  stats: STATS,
  editorialQuote: EDITORIAL_QUOTE,
  cta: CTA,
} = dvcContent.sections

const DVC_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(255,142,174,0.82) 38%, rgba(215,1,69,0.95) 72%, rgba(255,255,255,0.22) 100%)"
const DVC_BADGE_CLASS = "border-[#D70145]/60 bg-[#D70145]/20 text-[#ff84ab]"
const STAT_ICONS = [TrendingUp, PlayCircle, BarChart3]

export default function DvcMarketingPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#D70145]/35 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — HERO */}
        <section className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-20 px-6 overflow-hidden bg-background">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(50% 52% at 50% 38%, rgba(215, 1, 69, 0.22) 0%, rgba(133, 0, 43, 0.08) 46%, transparent 74%)",
            }}
          />

          <div className="max-w-5xl mx-auto text-center flex flex-col items-center relative z-10">
            <Badge variant="outline" className={`mb-6 font-mono tracking-widest text-[10px] uppercase ${DVC_BADGE_CLASS}`}>
              {HERO.badge}
            </Badge>

            <GrainHeading
              as="h1"
              gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
              className="whitespace-normal px-2 py-0 font-display font-black uppercase text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.9] tracking-tight"
              style={{
                backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)`,
                backgroundSize: "110px 110px, 100% 100%",
                backgroundBlendMode: "multiply, normal",
              }}
            >
              {HERO.headline.line1}
            </GrainHeading>

            <GrainHeading
              as="span"
              gradient={DVC_GRADIENT}
              className="whitespace-normal px-2 py-0 font-display font-black uppercase text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.92] tracking-tight"
            >
              {HERO.headline.outlined}
            </GrainHeading>

            <p className="mt-6 text-sm md:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
              {HERO.description}
            </p>

            <div className="mt-10">
              <Button
                variant="primary"
                className="rounded-full bg-[#D70145] text-white border-[#D70145] hover:bg-[#ef195d] font-bold px-8 py-4 cursor-pointer"
                onClick={() => document.getElementById("dvc-showcase")?.scrollIntoView({ behavior: "smooth" })}
              >
                {HERO.cta.label}
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 2 — BORDERLESS SHOWCASE BLOCKS */}
        <section id="dvc-showcase" className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-7xl mx-auto flex flex-col gap-20 md:gap-28">
            {SHOWCASE.blocks.map((block, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div key={block.title} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className={`lg:col-span-5 flex flex-col items-start ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${DVC_BADGE_CLASS}`}>
                      {block.tag}
                    </Badge>
                    <GrainHeading
                      as="h3"
                      gradient={DVC_GRADIENT}
                      className="whitespace-normal px-0 py-0 text-[clamp(1.6rem,3.2vw,2.6rem)]"
                    >
                      {block.title}
                    </GrainHeading>
                    <p className="mt-5 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans font-medium">
                      {block.description}
                    </p>
                  </div>

                  <motion.div
                    whileHover={{ y: -8, boxShadow: "0 20px 50px -12px rgba(215, 1, 69, 0.42)" }}
                    className={`lg:col-span-7 relative rounded-3xl overflow-hidden bg-neutral-950 p-3 transition-all duration-300 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-900">
                      <Image
                        src={block.image}
                        alt={block.title}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 3 — DVC CAPABILITIES GLASSY GRID */}
        <section className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${DVC_BADGE_CLASS}`}>
                {CAPABILITIES.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={DVC_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.75rem,4.4vw,3.5rem)]"
              >
                {CAPABILITIES.heading}
              </GrainHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CAPABILITIES.domains.map((domain, idx) => (
                <GlassyNoiseCard key={domain.title} accentHex="#D70145" className="p-8">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#ff6b98]">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="font-anton text-lg text-foreground-subtle">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display font-black text-lg uppercase text-white tracking-wide mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-foreground-secondary text-xs sm:text-sm font-sans leading-relaxed font-medium">
                    {domain.description}
                  </p>
                </GlassyNoiseCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — DVC PERFORMANCE STATS */}
        <section className="relative w-full py-20 bg-background px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATS.items.map((stat, idx) => {
              const IconComp = STAT_ICONS[idx % STAT_ICONS.length]
              return (
                <GlassyNoiseCard key={stat.label} accentHex="#D70145" className="p-8">
                  <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <IconComp className="w-7 h-7 text-[#ff6b98] mb-4" />
                    <span className="font-anton text-5xl font-black text-white tracking-tight">{stat.value}</span>
                    <p className="mt-2 text-[10px] font-mono font-bold text-white/60 uppercase tracking-widest">
                      {stat.label}
                    </p>
                  </div>
                </GlassyNoiseCard>
              )
            })}
          </div>
        </section>

        {/* SECTION 5 — GLASSY EDITORIAL QUOTE */}
        <section className="relative w-full py-20 bg-background px-6">
          <div className="max-w-4xl mx-auto">
            <GlassyNoiseCard accentHex="#D70145" hoverLift={false} className="p-10 md:p-14 text-center">
              <div className="flex flex-col items-center">
                <Quote className="w-9 h-9 text-[#ff6b98] opacity-80 mb-5" />
                <p className="font-display font-black text-lg md:text-2xl uppercase tracking-wide text-white leading-relaxed">
                  &ldquo;{EDITORIAL_QUOTE.quote}&rdquo;
                </p>
                <span className="font-mono text-[10px] font-bold tracking-widest text-white/55 uppercase mt-5">
                  {EDITORIAL_QUOTE.attribution}
                </span>
              </div>
            </GlassyNoiseCard>
          </div>
        </section>

        {/* SECTION 6 — CTA */}
        <ServiceCtaSection
          heading={CTA.heading}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="215, 1, 69"
          gradient={DVC_GRADIENT}
          badgeClassName={DVC_BADGE_CLASS}
          buttonClassName="bg-[#D70145] text-white border-[#D70145] hover:bg-[#ef195d]"
        />
      </main>
    </div>
  )
}
