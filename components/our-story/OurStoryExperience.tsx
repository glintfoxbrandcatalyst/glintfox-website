"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, ArrowDown, Plus, Minus } from "lucide-react"

const GRAIN_TEXTURE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const METRICS = [
  { value: "200+", label: "Brands Partnered", accent: "#EDA100" },
  { value: "5x", label: "Average ROAS", accent: "#3A82A4" },
  { value: "8+", label: "Years of Craft", accent: "#D70145" },
  { value: "98%", label: "Client Retention", accent: "#EDA100" },
]

const PRINCIPLES = [
  {
    index: "01",
    title: "Data-Led Creative",
    tag: "Strategy",
    summary: "Every creative decision starts with numbers we can show you—never guesswork.",
    detail:
      "Before a single frame is shot or a pixel is placed, we audit your funnel, market positioning, and acquisition economics so creative output compounds measurable revenue.",
    glow: "radial-gradient(60% 100% at 0% 50%, rgba(237, 161, 0, 0.22) 0%, transparent 72%)",
  },
  {
    index: "02",
    title: "Zero Hand-Offs",
    tag: "Velocity",
    summary: "One unified team from first strategy call to final cut and live launch.",
    detail:
      "Creative direction and growth engineering sit at the same table. No account-manager telephone game, no diluted briefs, and no waiting weeks between departments.",
    glow: "radial-gradient(60% 100% at 0% 50%, rgba(58, 130, 164, 0.24) 0%, transparent 72%)",
  },
  {
    index: "03",
    title: "Anti-Template Craft",
    tag: "Identity",
    summary: "Cinematic work built to feel unmistakably like your brand—and convert.",
    detail:
      "Templates blend in and get scrolled past. We fuse 3D motion, cinema-grade production, and bespoke web systems into category-defining brand presence.",
    glow: "radial-gradient(60% 100% at 0% 50%, rgba(215, 1, 69, 0.22) 0%, transparent 72%)",
  },
  {
    index: "04",
    title: "Radical Transparency",
    tag: "Trust",
    summary: "Real figures, plain language, and accountability tied to actual business growth.",
    detail:
      "No vanity decks or bloated impressions. You get live performance clarity and straight answers on what is working, what we are cutting, and what scales next.",
    glow: "radial-gradient(60% 100% at 0% 50%, rgba(237, 161, 0, 0.2) 0%, rgba(58, 130, 164, 0.14) 45%, transparent 75%)",
  },
]

const FOUNDERS = [
  {
    index: "01",
    name: "Bilal",
    role: "Founder & Growth Architect",
    image: "/bilal-potrait.jpeg",
    bio: "Engineers the data-driven acquisition and performance systems that turn bold creative into predictable, compounding revenue.",
    focus: ["Performance Systems", "Paid Acquisition", "Growth Strategy"],
    accent: "#3A82A4",
    glow: "radial-gradient(70% 80% at 10% 90%, rgba(58, 130, 164, 0.28) 0%, transparent 70%)",
  },
  {
    index: "02",
    name: "Munazza",
    role: "Founder & Creative Director",
    image: "/munazza-potrait.jpeg",
    bio: "Directs the visual language, cinematic storytelling, and conversion-focused brand worlds that make GlintFox clients impossible to ignore.",
    focus: ["Art Direction", "Brand Systems", "Cinematic Production"],
    accent: "#EDA100",
    glow: "radial-gradient(70% 80% at 90% 90%, rgba(237, 161, 0, 0.26) 0%, transparent 70%)",
  },
]

function KarachiClock() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
        setTime(`${formatted} PKT`)
      } catch {
        setTime("PKT")
      }
    }
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [])

  return <span>{time || "— PKT"}</span>
}

function NoiseLayer({ opacity = 0.28 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mix-blend-overlay"
      style={{
        opacity,
        backgroundImage: GRAIN_TEXTURE_URI,
        backgroundRepeat: "repeat",
        backgroundSize: "180px 180px",
        filter: "contrast(160%) brightness(105%)",
      }}
    />
  )
}

export default function OurStoryExperience() {
  const [activePrinciple, setActivePrinciple] = useState<number>(0)

  return (
    <div className="relative min-h-screen w-full bg-[#050507] text-[#F8FAFC] overflow-x-clip selection:bg-[#EDA100]/30 selection:text-white">
      {/* Global signature ambient aura + tactile noise background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: [
            "radial-gradient(720px circle at 8% 22%, rgba(237, 161, 0, 0.08), transparent 62%)",
            "radial-gradient(760px circle at 92% 60%, rgba(58, 130, 164, 0.09), transparent 64%)",
            "radial-gradient(540px circle at 48% 88%, rgba(215, 1, 69, 0.055), transparent 65%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage: GRAIN_TEXTURE_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
          filter: "contrast(150%)",
        }}
      />

      <main className="relative z-10 w-full">
        {/* ================================================================
            00 / FULL-WIDTH HERO BANNER
           ================================================================ */}
        <section className="relative w-full min-h-[82vh] sm:min-h-[88vh] lg:min-h-[94vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.1]">
          {/* Full-width edge-to-edge banner image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/our-story-header-image .png"
              alt="GlintFox collective silhouettes"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center sm:object-[center_35%] scale-[1.01]"
            />

            {/* Top scrim so the fixed site navigation stays crisp */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#050507]/85 via-[#050507]/35 to-transparent"
            />

            {/* Bottom cinematic vignette melting into dark obsidian page */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/55 to-transparent"
            />

            {/* Subtle warm/cool signature tint + grain over banner */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(65% 55% at 15% 100%, rgba(237, 161, 0, 0.16), transparent 65%), radial-gradient(60% 55% at 88% 100%, rgba(58, 130, 164, 0.18), transparent 65%)",
              }}
            />
            <NoiseLayer opacity={0.34} />
          </div>

          {/* Top Editorial Metadata Rail (clears fixed header) */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-full border border-white/15 bg-[#050507]/65 px-4 py-2 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/85"
            >
              <span className="inline-flex items-center gap-2 text-[#EDA100]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EDA100] animate-pulse" />
                00 / Our Story
              </span>
              <span className="text-white/25">|</span>
              <span>Karachi, PK</span>
              <span className="text-white/25">|</span>
              <KarachiClock />
            </motion.div>
          </div>

          {/* Bottom Floating Frosted-Glass Editorial Dock */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 pt-24">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] border border-white/[0.15] bg-[#07080c]/72 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 shadow-[0_28px_80px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.18)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(50% 90% at 0% 100%, rgba(237, 161, 0, 0.14), transparent 70%), radial-gradient(45% 85% at 100% 0%, rgba(58, 130, 164, 0.14), transparent 72%)",
                }}
              />
              <NoiseLayer opacity={0.32} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
                <div className="lg:col-span-8">
                  <h1 className="font-display text-[clamp(2.5rem,6.2vw,5.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-white">
                    One Team. <br />
                    <span className="bg-gradient-to-r from-white via-[#EDA100] to-[#3A82A4] bg-clip-text text-transparent">
                      Built to Catalyze.
                    </span>
                  </h1>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between gap-5 lg:border-l lg:border-white/[0.1] lg:pl-8">
                  <p className="font-sans text-sm sm:text-base leading-relaxed text-white/75 tracking-normal">
                    An independent creative &amp; growth studio in Karachi. We pair cinema-grade
                    brand worlds with ruthless performance architecture—under one roof.
                  </p>

                  <a
                    href="#origin"
                    className="group inline-flex items-center justify-between border-t border-white/[0.1] pt-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65 hover:text-white transition-colors"
                  >
                    <span>Read the Manifesto</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#EDA100] transition-transform duration-300 group-hover:translate-y-0.5">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================================================================
            01 / THE ORIGIN & METRICS (UNANIM PRECISION GRID)
           ================================================================ */}
        <section id="origin" className="relative w-full py-16 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            {/* Section Index Header */}
            <div className="flex items-center justify-between border-b border-white/[0.1] pb-4 mb-10 sm:mb-14">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDA100]">
                01 / The Origin
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Why We Built GlintFox
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Statement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65 }}
                className="lg:col-span-5"
              >
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-white">
                  Tired of cookie-cutter agencies &amp; vanity metrics.
                </h2>
                <div className="mt-6 h-px w-20 bg-gradient-to-r from-[#EDA100] to-transparent" />
              </motion.div>

              {/* Right Concise Manifesto Glass Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="lg:col-span-7 relative overflow-hidden rounded-[22px] border border-white/[0.12] bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)]"
              >
                <NoiseLayer opacity={0.26} />
                <div className="relative z-10 space-y-5 font-sans text-base sm:text-lg leading-relaxed text-white/78">
                  <p>
                    Too many agencies hand you a recycled template and a report full of numbers
                    that never touch your bottom line. We wanted something sharper: cinematic
                    creative that feels unmistakably yours, backed by data you can verify.
                  </p>
                  <p className="text-white/65">
                    We couldn&apos;t find that in one place—so we built it. Munazza leads the
                    creative. Bilal leads the growth. Zero hand-offs means your idea hits the
                    screen exactly as pitched, engineered from frame one to bring in real customers.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* 4-Cell Glassy Metrics Strip */}
            <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-[22px] border border-white/[0.12] bg-white/[0.025] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              {METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className={`relative p-6 sm:p-8 flex flex-col justify-between gap-4 border-white/[0.08] ${
                    idx % 2 === 1 ? "border-l" : ""
                  } ${idx >= 2 ? "border-t lg:border-t-0" : ""} ${
                    idx > 0 ? "lg:border-l" : ""
                  }`}
                >
                  <NoiseLayer opacity={0.2} />
                  <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                    0{idx + 1}
                  </span>
                  <div className="relative z-10">
                    <div
                      className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight"
                      style={{ color: metric.accent }}
                    >
                      {metric.value}
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                      {metric.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            02 / HOW WE WORK — NUMBERED INTERACTIVE INDEX
           ================================================================ */}
        <section className="relative w-full py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.1] pb-5 mb-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3A82A4] block mb-2">
                  02 / Studio Ethos
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-none text-white">
                  How We Operate
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-white/55 max-w-sm">
                Four non-negotiable rules that govern every brand system, film, and campaign we ship.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#090a0e]/75 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)]">
              <NoiseLayer opacity={0.26} />
              <div className="relative z-10 divide-y divide-white/[0.08]">
                {PRINCIPLES.map((item, idx) => {
                  const isOpen = activePrinciple === idx
                  return (
                    <div
                      key={item.index}
                      className="relative transition-colors duration-300"
                    >
                      {/* Active directional glass glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                        style={{
                          background: item.glow,
                          opacity: isOpen ? 1 : 0,
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => setActivePrinciple(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="relative z-10 w-full text-left px-5 sm:px-8 py-6 sm:py-7 grid grid-cols-12 items-center gap-4 group cursor-pointer"
                      >
                        <span className="col-span-2 sm:col-span-1 font-mono text-xs sm:text-sm tracking-[0.18em] text-[#EDA100]">
                          {item.index}
                        </span>

                        <div className="col-span-8 sm:col-span-5">
                          <h3 className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-bold uppercase tracking-tight text-white group-hover:text-[#EDA100] transition-colors">
                            {item.title}
                          </h3>
                        </div>

                        <p className="hidden sm:block sm:col-span-5 font-sans text-sm text-white/60 pr-4">
                          {item.summary}
                        </p>

                        <div className="col-span-2 sm:col-span-1 flex justify-end">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                              isOpen
                                ? "border-[#EDA100]/60 bg-[#EDA100]/15 text-[#EDA100]"
                                : "border-white/15 bg-white/[0.03] text-white/60 group-hover:border-white/35 group-hover:text-white"
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: "easeOut" }}
                            className="overflow-hidden relative z-10"
                          >
                            <div className="px-5 sm:px-8 pb-7 pt-1 grid grid-cols-12 gap-4">
                              <div className="hidden sm:block sm:col-span-1" />
                              <div className="col-span-12 sm:col-span-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                                <p className="font-sans text-sm sm:text-base leading-relaxed text-white/78 max-w-2xl">
                                  {item.detail}
                                </p>
                                <span className="self-start sm:self-center shrink-0 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                                  {item.tag}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            03 / THE ARCHITECTS (COMPACT FOUNDERS DUO)
           ================================================================ */}
        <section className="relative w-full py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.1] pb-5 mb-10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDA100] block mb-2">
                  03 / Leadership
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-none text-white">
                  The Architects
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-white/55 max-w-sm">
                Two disciplines, one table—merging art direction with conversion architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {FOUNDERS.map((founder, idx) => (
                <motion.article
                  key={founder.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, delay: idx * 0.1 }}
                  className="group relative overflow-hidden rounded-[24px] border border-white/[0.13] bg-[#0a0b10]/80 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] transition-[border-color] duration-500 hover:border-white/[0.25]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: founder.glow }}
                  />
                  <NoiseLayer opacity={0.28} />

                  <div className="relative z-10 flex flex-col gap-5">
                    {/* Portrait Frame */}
                    <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-white/[0.1] bg-[#050507]">
                      <Image
                        src={founder.image}
                        alt={founder.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top grayscale-[35%] contrast-[1.06] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-[#050507]/70 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
                        {founder.index} / Partner
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col gap-3 px-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                          {founder.name}
                        </h3>
                        <span
                          className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]"
                          style={{ color: founder.accent }}
                        >
                          {founder.role}
                        </span>
                      </div>

                      <p className="font-sans text-sm sm:text-base leading-relaxed text-white/70">
                        {founder.bio}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
                        {founder.focus.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            04 / CONCISE STUDIO CTA (UNANIM SIGN-OFF IN SIGNATURE GLASS)
           ================================================================ */}
        <section className="relative w-full pt-8 pb-20 sm:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[26px] border border-white/[0.16] bg-[#0a0b10]/85 backdrop-blur-2xl p-8 sm:p-12 lg:p-16 shadow-[0_32px_90px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.18)]"
            >
              {/* Luminous signature multi-stop glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: [
                    "radial-gradient(55% 95% at 0% 100%, rgba(237, 161, 0, 0.28) 0%, rgba(171, 50, 0, 0.14) 40%, transparent 75%)",
                    "radial-gradient(55% 90% at 100% 0%, rgba(58, 130, 164, 0.3) 0%, rgba(0, 1, 95, 0.18) 45%, transparent 78%)",
                    "radial-gradient(45% 65% at 55% 100%, rgba(215, 1, 69, 0.16) 0%, transparent 72%)",
                  ].join(", "),
                }}
              />
              <NoiseLayer opacity={0.38} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDA100] block mb-4">
                    04 / Start a Project
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-white">
                    One Discipline or <br />
                    <span className="bg-gradient-to-r from-white via-[#EDA100] to-[#3A82A4] bg-clip-text text-transparent">
                      The Full Engine.
                    </span>
                  </h2>
                  <p className="mt-5 font-sans text-base sm:text-lg text-white/72 max-w-xl leading-relaxed">
                    Tell us about your brand and where you want to take it. We&apos;ll send back a
                    free growth audit with clear, actionable next steps.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
                  <Link
                    href="/contact"
                    className="group inline-flex w-full sm:w-auto lg:w-full items-center justify-between gap-4 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_32px_rgba(255,107,26,0.35)] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <span>Book Your Free Audit</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href="/services"
                    className="group inline-flex w-full sm:w-auto lg:w-full items-center justify-between gap-4 rounded-full border border-white/20 bg-white/[0.05] px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.1]"
                  >
                    <span>Explore Capabilities</span>
                    <ArrowUpRight className="h-4 w-4 text-[#3A82A4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
