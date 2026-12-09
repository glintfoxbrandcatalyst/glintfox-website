"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { Cpu, Zap, Sparkles, Layers, Box } from "lucide-react"
import cgiContent from "@/content/services/cgi-animation.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  ServiceProcessTimeline,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemePrimitives"

const { hero: HERO, showcasePanels: SHOWCASE, pipeline: PIPELINE, stats: STATS, cta: CTA } =
  cgiContent.sections

const CGI_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(165,180,252,0.8) 38%, rgba(77,97,255,0.95) 72%, rgba(255,255,255,0.22) 100%)"
const CGI_BADGE_CLASS = "border-[#4d61ff]/60 bg-[#00015F]/45 text-[#a5b4fc]"
const STAT_ICONS = [Cpu, Sparkles, Layers]

export default function CgiAnimationPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#4d61ff]/40 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — HERO */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-6 overflow-hidden bg-background">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(48% 52% at 24% 35%, rgba(77, 97, 255, 0.22) 0%, rgba(0, 1, 95, 0.14) 45%, transparent 75%), radial-gradient(45% 50% at 80% 70%, rgba(77, 97, 255, 0.16) 0%, transparent 72%)",
            }}
          />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <Badge variant="outline" className={`mb-6 font-mono tracking-widest text-[10px] uppercase ${CGI_BADGE_CLASS}`}>
                {HERO.badge}
              </Badge>

              <GrainHeading
                as="h1"
                gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
                stroke="0.75px rgba(255, 255, 255, 0.18)"
                className="whitespace-normal px-0 py-0 font-display font-black uppercase text-[clamp(3rem,7.5vw,6.4rem)] leading-[0.9] tracking-tight drop-shadow-[0_10px_36px_rgba(0,0,0,0.85)]"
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
                gradient={CGI_GRADIENT}
                className="whitespace-normal px-0 py-0 font-display font-black uppercase text-[clamp(3rem,7.5vw,6.4rem)] leading-[0.92] tracking-tight"
              >
                {HERO.headline.highlight}
              </GrainHeading>

              <p className="mt-6 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans max-w-xl font-medium">
                {HERO.description}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <Button
                  variant="primary"
                  className="rounded-full bg-[#3344ff] text-white border-[#4d61ff] hover:bg-[#4d61ff] font-bold px-8 py-4 cursor-pointer"
                  onClick={() => document.getElementById("panels-showcase")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {HERO.cta.label}
                </Button>
              </div>
            </div>

            {/* Drifting Glassy Noisy Video Cards */}
            <div className="lg:col-span-5 relative h-[400px] flex items-center justify-center md:h-[450px]">
              <motion.div
                animate={{ y: [0, -14, 0], rotate: [-3, -1, -3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-64 z-20 left-2 sm:left-4 top-4"
              >
                <GlassyNoiseCard accentHex="#4d61ff" hoverLift={false} className="p-5">
                  <div className="w-full h-40 rounded-2xl overflow-hidden bg-black mb-4">
                    <video src={HERO.floatingCards[0]?.video ?? "/cgi-2.mp4"} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Box className="w-3.5 h-3.5 text-[#818cf8]" />
                    {HERO.floatingCards[0]?.title}
                  </h4>
                  <p className="text-[10px] text-foreground-muted mt-1 font-semibold">{HERO.floatingCards[0]?.subtitle}</p>
                </GlassyNoiseCard>
              </motion.div>

              <motion.div
                animate={{ y: [0, 14, 0], rotate: [5, 3, 5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute w-56 z-10 right-2 sm:right-4 bottom-4"
              >
                <GlassyNoiseCard accentHex="#4d61ff" hoverLift={false} className="p-4">
                  <div className="w-full h-32 rounded-xl overflow-hidden bg-black mb-3">
                    <video src={HERO.floatingCards[1]?.video ?? "/cgi-3.mp4"} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#818cf8]" />
                    {HERO.floatingCards[1]?.title}
                  </h4>
                  <p className="text-[10px] text-foreground-muted mt-1 font-semibold">{HERO.floatingCards[1]?.subtitle}</p>
                </GlassyNoiseCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — BORDERLESS VIDEO SHOWCASE PANELS */}
        <section id="panels-showcase" className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-7xl mx-auto flex flex-col gap-20 md:gap-28">
            {SHOWCASE.items.map((panel, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div key={panel.title} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className={`lg:col-span-5 flex flex-col items-start ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${CGI_BADGE_CLASS}`}>
                      {panel.tag}
                    </Badge>
                    <GrainHeading
                      as="h3"
                      gradient={CGI_GRADIENT}
                      className="whitespace-normal px-0 py-0 text-[clamp(1.6rem,3.2vw,2.6rem)]"
                    >
                      {panel.title}
                    </GrainHeading>
                    <p className="mt-5 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans font-medium">
                      {panel.description}
                    </p>
                  </div>

                  <motion.div
                    whileHover={{ y: -8, boxShadow: "0 20px 50px -12px rgba(77, 97, 255, 0.42)" }}
                    className={`lg:col-span-7 relative rounded-3xl overflow-hidden bg-neutral-950 p-3 transition-all duration-300 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black">
                      <video
                        src={panel.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 3 — RENDER ARCHITECTURE TIMELINE */}
        <ServiceProcessTimeline
          badge={PIPELINE.badge}
          heading={PIPELINE.heading}
          steps={PIPELINE.steps.map((s) => ({ step: s.step, title: s.name, description: s.description }))}
          accentHex="#00015F"
          accentLightHex="#6366f1"
          gradient={CGI_GRADIENT}
          badgeClassName={CGI_BADGE_CLASS}
        />

        {/* SECTION 4 — GLASSY NOISY COMPUTE STATS */}
        <section className="relative w-full py-20 bg-background px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATS.items.map((stat, idx) => {
              const IconComp = STAT_ICONS[idx % STAT_ICONS.length]
              return (
                <GlassyNoiseCard key={stat.label} accentHex="#4d61ff" className="p-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 backdrop-blur-md flex items-center justify-center text-[#818cf8]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-anton text-3xl font-black tracking-tight text-white">
                        {stat.value}
                      </h4>
                      <p className="text-[10px] text-foreground-muted uppercase tracking-widest font-bold font-sans mt-1">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </GlassyNoiseCard>
              )
            })}
          </div>
        </section>

        {/* SECTION 5 — CTA */}
        <ServiceCtaSection
          heading={CTA.heading}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="77, 97, 255"
          gradient={CGI_GRADIENT}
          badgeClassName={CGI_BADGE_CLASS}
          buttonClassName="bg-[#3344ff] text-white border-[#4d61ff] hover:bg-[#4d61ff]"
          icon={<Zap className="w-4 h-4" />}
        />
      </main>
    </div>
  )
}
