"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { Newspaper, Send, Users, ShieldAlert, Award, FileText, CheckCircle, ArrowRight, Globe, TrendingUp, MessageSquare, Camera } from "lucide-react"
import prContent from "@/content/services/pr-management.json"

const {
  hero: HERO,
  capabilities: CAPABILITIES,
  roadmap: ROADMAP,
  stats: STATS,
  cta: CTA,
} = prContent.sections

const TAB_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "digital-pr": Users,
  media: Camera,
  leadership: Award,
  reputation: ShieldAlert,
}

const TABS = CAPABILITIES.tabs.map((tab) => ({
  id: tab.id,
  title: tab.title,
  desc: tab.description,
  icon: TAB_ICONS[tab.id] ?? Users,
}))

const STEPS = ROADMAP.steps.map((s) => ({
  step: s.step,
  title: s.title,
  desc: s.description,
}))

const STAT_ICONS = [Camera, CheckCircle, Award]

export default function PrManagementPage() {
  const [activeTab, setActiveTab] = useState("digital-pr")
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0]

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#EDA100]/30 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* Newspaper Editorial Hero with Luminous Growth Line BG */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-24 px-6 overflow-hidden border-b border-[#EDA100]/20 bg-[#050507]">
          {/* Subtle atmospheric bottom-right & under-curve glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(58% 62% at 82% 85%, rgba(237, 161, 0, 0.2) 0%, rgba(171, 96, 0, 0.08) 45%, transparent 75%), radial-gradient(45% 45% at 20% 92%, rgba(237, 161, 0, 0.12) 0%, transparent 70%)",
            }}
          />

          {/* Glowing S-Curve Growth Line Background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <svg
              viewBox="0 0 1440 760"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full"
            >
              <defs>
                {/* Area fill gradient beneath the curve */}
                <linearGradient id="pr-growth-area" x1="50%" y1="15%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0.24" />
                  <stop offset="48%" stopColor="#EDA100" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                </linearGradient>

                {/* Horizontal fade-in stroke gradient (soft left -> bright luminous right) */}
                <linearGradient id="pr-growth-stroke" x1="0%" y1="60%" x2="100%" y2="20%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0.14" />
                  <stop offset="18%" stopColor="#EDA100" stopOpacity="0.52" />
                  <stop offset="52%" stopColor="#FFD26A" stopOpacity="0.92" />
                  <stop offset="82%" stopColor="#FFE9B0" stopOpacity="1" />
                  <stop offset="100%" stopColor="#FFF7DF" stopOpacity="1" />
                </linearGradient>

                {/* Outer glow stroke gradient */}
                <linearGradient id="pr-growth-glow" x1="0%" y1="60%" x2="100%" y2="20%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0" />
                  <stop offset="20%" stopColor="#EDA100" stopOpacity="0.35" />
                  <stop offset="60%" stopColor="#EDA100" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#FFD26A" stopOpacity="0.9" />
                </linearGradient>

                {/* 3D glossy orb sphere gradient */}
                <radialGradient id="pr-growth-orb" cx="35%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="32%" stopColor="#FFE7A8" />
                  <stop offset="70%" stopColor="#EDA100" />
                  <stop offset="100%" stopColor="#6E4400" />
                </radialGradient>

                {/* Wide ambient glow blur */}
                <filter id="pr-growth-blur-wide" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="20" />
                </filter>

                {/* Mid crisp glow blur */}
                <filter id="pr-growth-blur-mid" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>

              {/* Soft luminous area under the growth curve */}
              <motion.path
                d="M -40 575 C 85 485, 175 505, 265 565 C 345 615, 435 605, 525 515 C 615 430, 715 478, 845 482 C 995 485, 1085 280, 1215 198 C 1300 144, 1385 114, 1490 92 L 1490 800 L -40 800 Z"
                fill="url(#pr-growth-area)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />

              {/* Wide outer glowing aura along the curve */}
              <motion.path
                d="M -40 575 C 85 485, 175 505, 265 565 C 345 615, 435 605, 525 515 C 615 430, 715 478, 845 482 C 995 485, 1085 280, 1215 198 C 1300 144, 1385 114, 1490 92"
                stroke="url(#pr-growth-glow)"
                strokeWidth="22"
                strokeLinecap="round"
                filter="url(#pr-growth-blur-wide)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Mid luminous halo */}
              <motion.path
                d="M -40 575 C 85 485, 175 505, 265 565 C 345 615, 435 605, 525 515 C 615 430, 715 478, 845 482 C 995 485, 1085 280, 1215 198 C 1300 144, 1385 114, 1490 92"
                stroke="url(#pr-growth-glow)"
                strokeWidth="9"
                strokeLinecap="round"
                filter="url(#pr-growth-blur-mid)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Crisp luminous core curve */}
              <motion.path
                d="M -40 575 C 85 485, 175 505, 265 565 C 345 615, 435 605, 525 515 C 615 430, 715 478, 845 482 C 995 485, 1085 280, 1215 198 C 1300 144, 1385 114, 1490 92"
                stroke="url(#pr-growth-stroke)"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Pulsing halo behind the 3D orb node */}
              <motion.circle
                cx="845"
                cy="482"
                r="44"
                fill="#EDA100"
                filter="url(#pr-growth-blur-wide)"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0.45, 0.78, 0.45], scale: [0.95, 1.12, 0.95] }}
                transition={{ duration: 3.6, delay: 0.9, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* 3D glossy illuminated sphere node on the curve */}
              <motion.circle
                cx="845"
                cy="482"
                r="17"
                fill="url(#pr-growth-orb)"
                stroke="rgba(255, 248, 225, 0.75)"
                strokeWidth="1.25"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.85, ease: "backOut" }}
              />
            </svg>
          </div>

          {/* Subtle analog matte grain texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] mix-blend-overlay"
            style={{
              backgroundImage: HEADING_GRAIN_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "190px 190px",
              filter: "contrast(155%)",
            }}
          />

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-6 border-[#EDA100]/50 bg-[#EDA100]/15 text-[#EDA100]">
              {HERO.badge}
            </Badge>

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight leading-none text-foreground font-anton max-w-6xl">
              {HERO.headline.line1}<br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #EDA100" }}>
                {HERO.headline.outlined}
              </span>
            </h1>

            <p className="mt-8 text-sm md:text-lg text-foreground-secondary leading-relaxed font-sans max-w-2xl font-semibold">
              {HERO.description}
            </p>

            <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                className="w-full md:w-auto bg-[#EDA100] text-[#050507] border-[#EDA100] hover:bg-accent-hover hover:border-accent-hover hover:text-white uppercase text-xs tracking-wider"
                onClick={() => (window.location.href = HERO.ctas[0]?.href ?? "/contact")}
              >
                {HERO.ctas[0]?.label} <Send className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="ghost"
                className="w-full md:w-auto uppercase text-xs tracking-wider"
                onClick={() => document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })}
              >
                {HERO.ctas[1]?.label}
              </Button>
            </div>
          </div>
        </section>

        {/* Capabilities Sliding Tab Deck */}
        <section id="capabilities" className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-neutral-800 bg-neutral-900">
                {CAPABILITIES.badge}
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                {CAPABILITIES.heading}
              </h2>
            </div>

            {/* Tab Selection */}
            <div className="flex border-b border-neutral-800 justify-center gap-4 md:gap-8 mb-12 flex-wrap md:flex-nowrap">
              {TABS.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 px-2 text-xs md:text-sm font-bold tracking-wider uppercase font-sans flex items-center gap-2 cursor-pointer transition-all border-b-2 ${isActive
                        ? "border-accent-hover text-accent-hover"
                        : "border-transparent text-neutral-500 hover:text-neutral-300"
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.title}
                  </button>
                )
              })}
            </div>

            {/* Tab Content Window */}
            <div className="min-h-[220px] bg-neutral-900 border border-neutral-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center border border-neutral-700">
                      {React.createElement(currentTab.icon, { className: "w-5 h-5 text-[#EDA100]" })}
                    </div>
                    <h3 className="text-2xl font-black uppercase text-white">
                      {currentTab.title}
                    </h3>
                  </div>
                  <p className="text-neutral-400 text-sm md:text-base font-semibold font-sans leading-relaxed max-w-3xl">
                    {currentTab.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Structured Outreach Roadmap Column Layout */}
        <section className="relative w-full py-24 md:py-36 bg-background-elevated border-t border-border">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="outline" className="mb-4">{ROADMAP.badge}</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase text-foreground tracking-tight leading-tight">
                {ROADMAP.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-l md:border-l-0 md:border-t border-border pt-8 md:pt-12 pl-6 md:pl-0">
              {STEPS.map((s, idx) => (
                <div key={idx} className="relative flex flex-col items-start">
                  <span className="font-anton text-4xl font-black text-[#EDA100] leading-none mb-4">
                    {s.step}
                  </span>
                  <h3 className="font-display font-black text-sm uppercase text-foreground tracking-wide mb-3">
                    {s.title}
                  </h3>
                  <p className="text-foreground-secondary text-xs font-sans leading-relaxed font-medium">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newspaper Bold Stats */}
        {/* <section className="relative w-full bg-neutral-950 text-white py-16 md:py-24 border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {STATS.items.map((stat, idx) => {
              const IconComp = STAT_ICONS[idx % STAT_ICONS.length]
              return (
                <div key={stat.label} className="group">
                  <span className="font-anton text-6xl md:text-8xl font-black text-[#EDA100] tracking-tight group-hover:scale-110 transition-transform inline-block">
                    {stat.value}
                  </span>
                  <h4 className="mt-3 text-xs md:text-sm font-bold text-neutral-400 uppercase tracking-widest font-sans flex items-center justify-center gap-1.5">
                    <IconComp className="w-4 h-4 text-[#EDA100]" /> {stat.label}
                  </h4>
                </div>
              )
            })}
          </div>
        </section> */}

        {/* Trust-Focused CTA Block */}
        <section className="relative w-full py-28 md:py-40 bg-background border-t border-border text-center px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase text-foreground tracking-tight leading-none font-anton">
              {CTA.headline.line1} <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #EDA100" }}>
                {CTA.headline.outlined}
              </span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-md font-semibold leading-relaxed">
              {CTA.description}
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="bg-[#EDA100] text-[#050507] border-[#EDA100] hover:bg-accent-hover hover:border-accent-hover hover:text-white"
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
