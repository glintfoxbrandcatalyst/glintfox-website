"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { MessageCircle, BarChart3, TrendingUp, Sparkles, Heart, Share2, Smartphone } from "lucide-react"
import socialContent from "@/content/services/social-media.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  ServiceProcessTimeline,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemePrimitives"

const {
  hero: HERO,
  roadmap: ROADMAP,
  channels: CHANNELS_SECTION,
  metrics: METRICS,
  cta: CTA,
} = socialContent.sections

const CRIMSON_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(255,140,175,0.82) 38%, rgba(215,1,69,0.95) 72%, rgba(255,255,255,0.22) 100%)"
const CRIMSON_BADGE_CLASS = "border-[#D70145]/60 bg-[#D70145]/20 text-[#ff84ab]"
const METRIC_ICONS = [TrendingUp, BarChart3, MessageCircle]
const SOCIAL_POST_PREVIEW = HERO.floatingPreviews[0]
const ANALYTICS_PREVIEW = HERO.floatingPreviews[1]

export default function SocialMediaPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#D70145]/35 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — FLOATING GLASSY POST CARDS HERO */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-6 overflow-hidden bg-background">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(48% 52% at 50% 42%, rgba(215, 1, 69, 0.22) 0%, rgba(133, 0, 43, 0.1) 46%, transparent 74%)",
            }}
          />

          <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10 w-full">
            <Badge variant="outline" className={`mb-6 font-mono tracking-widest text-[10px] uppercase ${CRIMSON_BADGE_CLASS}`}>
              {HERO.badge}
            </Badge>

            <GrainHeading
              as="h1"
              gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
              stroke="0.75px rgba(255, 255, 255, 0.18)"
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
              gradient={CRIMSON_GRADIENT}
              className="whitespace-normal px-2 py-0 font-display font-black uppercase text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.92] tracking-tight"
            >
              {HERO.headline.highlight}
            </GrainHeading>

            <p className="mt-6 text-sm md:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
              {HERO.description}
            </p>

            <div className="mt-8">
              <Button
                variant="primary"
                className="rounded-full bg-[#D70145] border-[#D70145] hover:bg-[#ef195d] text-white font-bold px-8 py-4 cursor-pointer"
                onClick={() => document.getElementById("social-roadmap")?.scrollIntoView({ behavior: "smooth" })}
              >
                {HERO.cta.label}
              </Button>
            </div>

            {/* Floating Glassy Preview Cards on Desktop */}
            <div className="hidden xl:block">
              <motion.div
                initial={{ x: -120, opacity: 0, rotate: -10 }}
                animate={{ x: -250, opacity: 0.92, rotate: -5 }}
                transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
                className="absolute w-64 left-8 top-1/4 text-left"
              >
                <GlassyNoiseCard accentHex="#D70145" hoverLift={false} className="p-5 font-sans text-xs">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#D70145] flex items-center justify-center font-bold text-white">G</div>
                    <div>
                      <h5 className="font-bold text-white text-[11px]">{SOCIAL_POST_PREVIEW?.handle}</h5>
                      <p className="text-[9px] text-white/45">{SOCIAL_POST_PREVIEW?.timestamp}</p>
                    </div>
                  </div>
                  <p className="text-white/80 font-medium mb-3 leading-relaxed">
                    {SOCIAL_POST_PREVIEW?.content}
                  </p>
                  <div className="flex justify-between text-white/50 border-t border-white/10 pt-2.5">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-[#ff6b98]" /> {SOCIAL_POST_PREVIEW?.stats?.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {SOCIAL_POST_PREVIEW?.stats?.comments}</span>
                    <span className="flex items-center gap-1"><Share2 className="w-3.5 h-3.5" /> {SOCIAL_POST_PREVIEW?.stats?.shares}</span>
                  </div>
                </GlassyNoiseCard>
              </motion.div>

              <motion.div
                initial={{ x: 120, opacity: 0, rotate: 10 }}
                animate={{ x: 250, opacity: 0.92, rotate: 5 }}
                transition={{ duration: 1.1, delay: 0.45, ease: "easeOut" }}
                className="absolute w-56 right-8 top-1/3 text-left"
              >
                <GlassyNoiseCard accentHex="#D70145" hoverLift={false} className="p-5 font-sans text-xs">
                  <div className="flex items-center gap-2 mb-3">
                    <Smartphone className="w-4 h-4 text-[#ff6b98]" />
                    <span className="font-mono font-bold text-[10px] text-white/60">{ANALYTICS_PREVIEW?.platform}</span>
                  </div>
                  <span className="text-[10px] text-white/45 uppercase font-bold tracking-widest block mb-1">{ANALYTICS_PREVIEW?.metricLabel}</span>
                  <span className="font-anton text-3xl font-black text-white">{ANALYTICS_PREVIEW?.value}</span>
                  <p className="text-[9px] text-emerald-400 font-bold mt-1">{ANALYTICS_PREVIEW?.caption}</p>
                </GlassyNoiseCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — STRATEGY ROADMAP TIMELINE */}
        <div id="social-roadmap">
          <ServiceProcessTimeline
            badge={ROADMAP.badge}
            heading={ROADMAP.heading}
            steps={ROADMAP.phases.map((p, idx) => ({
              step: `0${idx + 1}`,
              title: p.title,
              description: p.description,
            }))}
            accentHex="#D70145"
            accentLightHex="#ff6b98"
            gradient={CRIMSON_GRADIENT}
            badgeClassName={CRIMSON_BADGE_CLASS}
          />
        </div>

        {/* SECTION 3 — PLATFORM BREAKDOWN MATRIX (GLASSY NOISY CARDS) */}
        <section className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${CRIMSON_BADGE_CLASS}`}>
                {CHANNELS_SECTION.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={CRIMSON_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.75rem,4.4vw,3.5rem)]"
              >
                {CHANNELS_SECTION.heading}
              </GrainHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CHANNELS_SECTION.items.map((chan, idx) => (
                <GlassyNoiseCard key={chan.name} accentHex="#D70145" className="p-8">
                  <div className="flex flex-col justify-between h-full gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#ff6b98]">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <span className="font-anton text-lg text-foreground-subtle">0{idx + 1}</span>
                      </div>
                      <h3 className="font-display font-black text-lg uppercase text-white tracking-wide mb-2">
                        {chan.name}
                      </h3>
                      <p className="text-foreground-secondary text-xs sm:text-sm font-sans leading-relaxed font-medium">
                        {chan.description}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-[#ff84ab] font-bold uppercase tracking-widest">
                      {chan.platform}
                    </span>
                  </div>
                </GlassyNoiseCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — GROWTH VECTOR METRICS */}
        <section className="relative w-full py-20 bg-background px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${CRIMSON_BADGE_CLASS}`}>
                {METRICS.badge}
              </Badge>
              <GrainHeading
                as="h3"
                gradient={CRIMSON_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.6rem,3.6vw,2.8rem)]"
              >
                {METRICS.heading}
              </GrainHeading>
            </div>

            <GlassyNoiseCard accentHex="#D70145" hoverLift={false} className="p-8 md:p-10">
              <div className="flex flex-col gap-7">
                {METRICS.items.map((metric, idx) => {
                  const IconComp = METRIC_ICONS[idx % METRIC_ICONS.length]
                  return (
                    <div key={metric.label}>
                      <div className="flex justify-between items-baseline mb-2.5">
                        <span className="text-xs font-bold uppercase tracking-wide text-white/80 font-sans flex items-center gap-2">
                          <IconComp className="w-4 h-4 text-[#ff6b98]" /> {metric.label}
                        </span>
                        <span className="font-anton text-lg font-black text-white">{metric.value}</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/[0.06] rounded-full overflow-hidden border border-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#D70145] to-[#ff6b98]"
                          style={{ width: `${metric.barPercent}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </GlassyNoiseCard>
          </div>
        </section>

        {/* SECTION 5 — CTA */}
        <ServiceCtaSection
          heading={`${CTA.headline.line1} ${CTA.headline.outlined}`}
          subheadline={CTA.subheadline}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="215, 1, 69"
          gradient={CRIMSON_GRADIENT}
          badgeClassName={CRIMSON_BADGE_CLASS}
          buttonClassName="bg-[#D70145] text-white border-[#D70145] hover:bg-[#ef195d]"
        />
      </main>
    </div>
  )
}
