"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Flame, MessageCircle, BarChart3, TrendingUp, Sparkles, Heart, Share2, Smartphone, ArrowRight } from "lucide-react"
import socialContent from "@/content/services/social-media.json"

const {
  hero: HERO,
  roadmap: ROADMAP,
  channels: CHANNELS_SECTION,
  metrics: METRICS,
  cta: CTA,
} = socialContent.sections

const PHASE_COLORS = [
  "bg-white text-[#0A0A0A] border-black/5",
  "bg-neutral-900 text-white border-neutral-850",
  "bg-[#CD0140] text-white border-[#CD0140]",
  "bg-white text-[#0A0A0A] border-black/5",
]

const STACK_CARDS = ROADMAP.phases.map((p, idx) => ({
  step: p.step,
  title: p.title,
  desc: p.description,
  color: PHASE_COLORS[idx % PHASE_COLORS.length],
}))

const CHANNELS = CHANNELS_SECTION.items.map((c) => ({
  name: c.name,
  platform: c.platform,
  desc: c.description,
}))

const METRIC_ICONS = [TrendingUp, BarChart3, MessageCircle]
const SOCIAL_POST_PREVIEW = HERO.floatingPreviews[0]
const ANALYTICS_PREVIEW = HERO.floatingPreviews[1]

export default function SocialMediaPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#D70145]/30 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* Floating Post Cards Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 overflow-hidden bg-neutral-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(#D7014524_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-tr from-[#D70145]/20 to-pink-500/10 blur-[110px] rounded-full pointer-events-none z-0" />

          <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="dark" className="mb-6 border-[#CD0140]/40 bg-[#CD0140]/10 text-[#CD0140]">
                {HERO.badge}
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none text-white font-anton"
            >
              {HERO.headline.line1} <br />
              <span className="bg-gradient-to-r from-[#FFA6C1] via-[#CD0140] to-rose-700 bg-clip-text text-transparent">
                {HERO.headline.highlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-gray-400 font-sans max-w-xl font-semibold leading-relaxed"
            >
              {HERO.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8"
            >
              <Button
                variant="dark"
                className="bg-[#D70145] border-[#D70145] hover:bg-transparent text-white"
                onClick={() => document.getElementById("stack-section")?.scrollIntoView({ behavior: "smooth" })}
              >
                {HERO.cta.label}
              </Button>
            </motion.div>

            {/* Flying Mockup Elements - Desktop preview */}
            <div className="hidden xl:block">
              {/* Flying card 1 */}
              <motion.div
                initial={{ x: -150, opacity: 0, rotate: -15 }}
                animate={{ x: -280, opacity: 0.85, rotate: -6 }}
                transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                className="absolute w-60 bg-[#131722]/90 border border-gray-800 rounded-3xl p-5 left-10 top-1/4 shadow-2xl text-left font-sans text-xs"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center font-bold">G</div>
                  <div>
                    <h5 className="font-bold text-white text-[11px]">{SOCIAL_POST_PREVIEW?.handle}</h5>
                    <p className="text-[9px] text-gray-500">{SOCIAL_POST_PREVIEW?.timestamp}</p>
                  </div>
                </div>
                <p className="text-gray-300 font-semibold mb-3 leading-relaxed">
                  {SOCIAL_POST_PREVIEW?.content} 👇
                </p>
                <div className="flex justify-between text-gray-500 border-t border-gray-800 pt-2.5">
                  <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-rose-500" /> {SOCIAL_POST_PREVIEW?.stats?.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {SOCIAL_POST_PREVIEW?.stats?.comments}</span>
                  <span className="flex items-center gap-1"><Share2 className="w-3.5 h-3.5" /> {SOCIAL_POST_PREVIEW?.stats?.shares}</span>
                </div>
              </motion.div>

              {/* Flying card 2 */}
              <motion.div
                initial={{ x: 150, opacity: 0, rotate: 15 }}
                animate={{ x: 280, opacity: 0.85, rotate: 6 }}
                transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                className="absolute w-56 bg-[#131722]/90 border border-gray-800 rounded-3xl p-5 right-10 top-1/3 shadow-2xl text-left font-sans text-xs"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Smartphone className="w-4 h-4 text-[#CD0140]" />
                  <span className="font-bold text-[10px] text-gray-400">{ANALYTICS_PREVIEW?.platform}</span>
                </div>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block mb-1">{ANALYTICS_PREVIEW?.metricLabel}</span>
                <span className="font-anton text-3xl font-black text-white">{ANALYTICS_PREVIEW?.value}</span>
                <p className="text-[9px] text-emerald-400 font-bold mt-1 font-semibold">{ANALYTICS_PREVIEW?.caption}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CSS Sticky Cards Stack Section */}
        <section id="stack-section" className="relative w-full py-24 md:py-36 bg-background-elevated border-t border-border">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="outline" className="mb-4 border-black/10 text-neutral-600">{ROADMAP.badge}</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase text-[#0A0A0A] tracking-tight leading-tight">
                {ROADMAP.heading}
              </h2>
            </div>

            {/* Sticky Container */}
            <div className="relative flex flex-col gap-12">
              {STACK_CARDS.map((card, idx) => (
                <div
                  key={idx}
                  className={`sticky top-28 border rounded-3xl p-8 md:p-12 shadow-2xl min-h-[280px] flex flex-col justify-between overflow-hidden ${card.color}`}
                >
                  <div className="flex justify-between items-baseline mb-6 border-b border-inherit/10 pb-4">
                    <span className="text-xs font-bold tracking-widest opacity-60 font-sans">{card.step}</span>
                    <Flame className="w-5 h-5 text-[#D70145]" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4">
                      {card.title}
                    </h3>
                    <p className="text-sm md:text-base font-sans leading-relaxed font-semibold opacity-75 max-w-2xl">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* platform breakdown matrix */}
        <section className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="border-neutral-800 text-neutral-400 mb-4 bg-neutral-900">{CHANNELS_SECTION.badge}</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                {CHANNELS_SECTION.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {CHANNELS.map((chan, idx) => (
                <div
                  key={idx}
                  className="bg-neutral-900 border border-neutral-850 rounded-3xl p-8 flex flex-col justify-between hover:border-[#D70145]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-4 h-4 text-[#D70145]" />
                      <h3 className="font-display font-black text-base md:text-lg uppercase text-white tracking-wide">
                        {chan.name}
                      </h3>
                    </div>
                    <p className="text-neutral-400 text-xs sm:text-sm font-sans leading-relaxed font-semibold mb-6">
                      {chan.desc}
                    </p>
                  </div>
                  <span className="text-[10px] text-[#D70145] font-bold uppercase tracking-wider font-sans">
                    {chan.platform}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Metrics (Progress indicators) */}
        <section className="relative w-full py-20 bg-background-elevated border-t border-border">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16 flex flex-col items-center">
              <Badge variant="outline" className="mb-4">{METRICS.badge}</Badge>
              <h3 className="text-3xl font-black uppercase text-foreground tracking-tight">{METRICS.heading}</h3>
            </div>

            <div className="flex flex-col gap-8">
              {METRICS.items.map((metric, idx) => {
                const IconComp = METRIC_ICONS[idx % METRIC_ICONS.length]
                return (
                  <div key={metric.label}>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-foreground-secondary font-sans flex items-center gap-1.5">
                        <IconComp className="w-4 h-4 text-[#D70145]" /> {metric.label}
                      </span>
                      <span className="font-anton text-lg font-black text-foreground">{metric.value}</span>
                    </div>
                    <div className="w-full h-3 bg-surface rounded-full overflow-hidden border border-border">
                      <div className="h-full bg-[#D70145] rounded-full" style={{ width: `${metric.barPercent}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Crimson Accent Block */}
        <section className="relative w-full py-28 md:py-40 bg-[#0A0A0A] overflow-hidden px-6 text-center text-white border-t border-neutral-900">
          <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-cta-sm" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-cta-sm)" />
            </svg>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-[#D70145]/35 to-[#ff6b98]/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase text-white tracking-tight leading-none font-anton">
              {CTA.headline.line1} <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #CD0140" }}>
                {CTA.headline.outlined}
              </span>
            </h2>
            <div className="mt-6 text-sm md:text-base text-gray-400 font-sans max-w-md font-semibold leading-relaxed">
              <h3 className="text-lg font-bold text-white mb-2">{CTA.subheadline}</h3>
              <p>{CTA.description}</p>
            </div>
            <div className="mt-10">
              <Button
                variant="dark"
                className="bg-white text-[#0A0A0A] border-white hover:bg-[#D70145] hover:text-white hover:border-[#D70145]"
                onClick={() => (window.location.href = CTA.button.href)}
              >
                {CTA.button.label} <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
