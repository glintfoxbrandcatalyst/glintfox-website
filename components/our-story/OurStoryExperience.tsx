"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, LayoutGrid, List } from "lucide-react"
import { GrainHeading } from "@/components/ui/GrainHeading"
import ourStoryContent from "@/content/our-story.json"

const GRAIN_TEXTURE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const {
  hero: HERO,
  manifestoStrip: MANIFESTO,
  selectedWorks: WORKS,
  capabilities: CAPABILITIES,
  studioAndTeam: STUDIO,
  closing: CLOSING,
} = ourStoryContent.sections

function KarachiClock() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
        setTime(`${formatted} PKT`)
      } catch {
        setTime("PKT")
      }
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return <span className="tabular-nums">{time || "--:--:-- PKT"}</span>
}

function NoiseLayer({ opacity = 0.24 }: { opacity?: number }) {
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
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [activeFilter, setActiveFilter] = useState<string>(WORKS.filters[0] ?? "All")

  const filteredWorks =
    activeFilter === "All"
      ? WORKS.items
      : WORKS.items.filter((item) => item.category === activeFilter)

  return (
    <div className="relative min-h-screen w-full bg-[#050507] text-[#F8FAFC] overflow-x-clip selection:bg-[#EDA100]/30 selection:text-white">
      {/* Global signature ambient aura + tactile noise background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: [
            "radial-gradient(720px circle at 8% 22%, rgba(237, 161, 0, 0.075), transparent 62%)",
            "radial-gradient(760px circle at 92% 60%, rgba(58, 130, 164, 0.085), transparent 64%)",
            "radial-gradient(540px circle at 48% 88%, rgba(215, 1, 69, 0.05), transparent 65%)",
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
            00 / FULL-WIDTH HERO BANNER (KEPT INTACT)
           ================================================================ */}
        <section className="relative w-full min-h-[82vh] sm:min-h-[88vh] lg:min-h-[94vh] flex flex-col justify-end overflow-hidden border-b border-white/[0.1]">
          <div className="absolute inset-0 z-0">
            <Image
              src={HERO.bannerImage.src}
              alt={HERO.bannerImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center sm:object-[center_35%] scale-[1.01]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#050507]/85 via-[#050507]/35 to-transparent"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/55 to-transparent"
            />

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

          {/* Big Hero Title at Bottom of Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-10 lg:pb-12 text-center"
          >
            <GrainHeading
              as="h1"
              gradient="linear-gradient(95deg, rgba(255,224,130,0.96) 0%, rgba(237,161,0,0.94) 30%, rgba(248,250,252,0.86) 52%, rgba(58,130,164,0.94) 76%, rgba(0,180,255,0.96) 100%)"
              stroke="1.5px rgba(255, 255, 255, 0.28)"
              className="font-display text-[clamp(3.75rem,13vw,13rem)] leading-[0.86] tracking-[-0.03em] drop-shadow-[0_14px_38px_rgba(0,0,0,0.85)] select-none"
            >
              {HERO.title}
            </GrainHeading>
          </motion.div>
        </section>

        {/* ================================================================
            01 / UNANIM-STYLE EDITORIAL STATEMENT + LIVE TELEMETRY GRID
           ================================================================ */}
        <section className="relative w-full border-b border-white/[0.1]">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Statement */}
            <div className="lg:col-span-8 p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-white/[0.08] relative overflow-hidden bg-white/[0.015] backdrop-blur-xl">
              <NoiseLayer opacity={0.2} />
              <div className="relative z-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDA100] block mb-6">
                  {MANIFESTO.eyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.2rem] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-white max-w-3xl">
                  {MANIFESTO.headline}
                </h2>
                <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-white/70 max-w-2xl">
                  {MANIFESTO.description}
                </p>
              </div>
            </div>

            {/* Right Live Studio Telemetry Panel */}
            <div className="lg:col-span-4 relative overflow-hidden bg-white/[0.025] backdrop-blur-2xl divide-y divide-white/[0.08] flex flex-col justify-between">
              <NoiseLayer opacity={0.24} />
              <div className="relative z-10 p-6 sm:px-8 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  {MANIFESTO.telemetry.availabilityLabel}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EDA100]">
                  <span className="h-2 w-2 rounded-full bg-[#EDA100] animate-pulse" />
                  {MANIFESTO.telemetry.availabilityStatus}
                </span>
              </div>

              <div className="relative z-10 p-6 sm:px-8 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  {MANIFESTO.telemetry.timezoneLabel}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/90">
                  <KarachiClock />
                </span>
              </div>

              <div className="relative z-10 p-6 sm:px-8 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  {MANIFESTO.telemetry.locationLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80 text-right">
                  {MANIFESTO.telemetry.locationValue}
                </span>
              </div>

              <div className="relative z-10 p-6 sm:px-8 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  {MANIFESTO.telemetry.foundedLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                  {MANIFESTO.telemetry.foundedValue}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            02 / UNANIM-STYLE "WORKS" INDEX WITH SUPERSCRIPT COUNTER + TOGGLE
           ================================================================ */}
        <section className="relative w-full border-b border-white/[0.1]">
          <div className="w-full">
            {/* Top Bar: Giant WORKS (04) + Filters + List/Grid Toggle */}
            <div className="p-6 sm:p-10 lg:px-14 lg:py-12 border-b border-white/[0.08] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3A82A4] block mb-3">
                  {WORKS.eyebrow}
                </span>
                <div className="inline-flex items-start gap-2">
                  <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-white">
                    {WORKS.heading}
                  </h2>
                  <span className="font-mono text-sm sm:text-base font-semibold text-[#EDA100] mt-1">
                    ({String(filteredWorks.length).padStart(2, "0")})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
                {/* Category Filter Pills */}
                <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.03] p-1 backdrop-blur-xl">
                  {WORKS.filters.map((filter) => {
                    const isActive = activeFilter === filter
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setActiveFilter(filter)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                          isActive
                            ? "bg-white text-[#050507] font-semibold"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        {filter}
                      </button>
                    )
                  })}
                </div>

                {/* List / Grid View Switch */}
                <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.03] p-1 backdrop-blur-xl">
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      viewMode === "list"
                        ? "bg-[#EDA100] text-[#050507] font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">List</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-[#EDA100] text-[#050507] font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Grid</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Works Items (List or Grid) */}
            <AnimatePresence mode="wait">
              {viewMode === "list" ? (
                <motion.div
                  key="list-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="divide-y divide-white/[0.08]"
                >
                  {filteredWorks.map((item) => (
                    <div
                      key={item.index}
                      className="group relative overflow-hidden px-6 sm:px-10 lg:px-14 py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center bg-white/[0.01] hover:bg-white/[0.04] backdrop-blur-xl transition-colors duration-300"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background:
                            "radial-gradient(50% 100% at 0% 50%, rgba(237, 161, 0, 0.14), transparent 70%), radial-gradient(45% 100% at 100% 50%, rgba(58, 130, 164, 0.14), transparent 70%)",
                        }}
                      />
                      <NoiseLayer opacity={0.18} />

                      <span className="relative z-10 md:col-span-1 font-mono text-xs tracking-[0.18em] text-white/40 group-hover:text-[#EDA100] transition-colors">
                        {item.index}
                      </span>

                      <div className="relative z-10 md:col-span-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                          {item.client}
                        </h3>
                        <p className="mt-1 font-sans text-xs sm:text-sm text-white/60 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="relative z-10 md:col-span-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="relative z-10 md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                        <div className="text-left md:text-right">
                          <span className="block font-display text-sm sm:text-base font-bold uppercase text-[#EDA100]">
                            {item.metric}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                            {item.category} · {item.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="grid-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-white/[0.08]"
                >
                  {filteredWorks.map((item, idx) => (
                    <div
                      key={item.index}
                      className={`group relative overflow-hidden p-7 sm:p-10 flex flex-col justify-between gap-6 bg-white/[0.02] hover:bg-white/[0.045] backdrop-blur-xl transition-colors duration-300 border-white/[0.08] ${
                        idx % 2 === 1 ? "md:border-l" : ""
                      } ${idx >= 2 ? "md:border-t" : ""}`}
                    >
                      <NoiseLayer opacity={0.22} />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-xs tracking-[0.18em] text-[#EDA100]">
                          {item.index} / {item.category}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                          {item.year}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                          {item.client}
                        </h3>
                        <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-white/70">
                          {item.summary}
                        </p>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/65"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-display text-sm font-bold uppercase text-[#3A82A4]">
                          {item.metric}
                        </span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ================================================================
            03 / UNANIM-STYLE NUMBERED CAPABILITIES MATRIX (01 - 06)
           ================================================================ */}
        <section className="relative w-full border-b border-white/[0.1]">
          <div className="w-full">
            <div className="p-6 sm:p-10 lg:px-14 lg:py-12 border-b border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDA100] block mb-3">
                  {CAPABILITIES.eyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white">
                  {CAPABILITIES.heading}
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-base text-white/60 max-w-md">
                {CAPABILITIES.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.items.map((service, idx) => (
                <Link
                  key={service.index}
                  href={service.href}
                  className={`group relative overflow-hidden p-7 sm:p-9 flex flex-col justify-between gap-7 bg-white/[0.015] hover:bg-white/[0.045] backdrop-blur-xl transition-colors duration-300 border-white/[0.08] border-b ${
                    idx % 2 === 1 ? "md:border-l" : ""
                  } ${idx % 3 !== 0 ? "lg:border-l" : "lg:border-l-0"} ${
                    idx >= CAPABILITIES.items.length - 3 ? "lg:border-b-0" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(70% 80% at 0% 100%, rgba(237, 161, 0, 0.14), transparent 70%), radial-gradient(60% 70% at 100% 0%, rgba(58, 130, 164, 0.14), transparent 72%)",
                    }}
                  />
                  <NoiseLayer opacity={0.2} />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#EDA100]">
                      {service.index}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#EDA100] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-sm leading-relaxed text-white/65">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="relative z-10 pt-4 border-t border-white/[0.08] flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                    {service.deliverables.map((del) => (
                      <li key={del}>· {del}</li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            04 / UNANIM-STYLE STUDIO STATS & LEADERSHIP SPLIT
           ================================================================ */}
        <section className="relative w-full border-b border-white/[0.1]">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Studio Intro + 2x2 Metrics Grid */}
            <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <div className="p-6 sm:p-10 lg:p-12">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3A82A4] block mb-3">
                  {STUDIO.eyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[0.98] tracking-[-0.02em] text-white">
                  {STUDIO.heading}
                </h2>
                <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-white/65">
                  {STUDIO.description}
                </p>
              </div>

              <div className="grid grid-cols-2 border-t border-white/[0.08]">
                {STUDIO.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`relative overflow-hidden p-6 sm:p-8 bg-white/[0.02] backdrop-blur-xl border-white/[0.08] ${
                      idx % 2 === 1 ? "border-l" : ""
                    } ${idx >= 2 ? "border-t" : ""}`}
                  >
                    <NoiseLayer opacity={0.18} />
                    <div className="relative z-10 font-display text-3xl sm:text-4xl font-extrabold text-white">
                      {stat.value}
                    </div>
                    <p className="relative z-10 mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Minimalist Editorial Founders Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
              {STUDIO.team.map((member) => (
                <article
                  key={member.name}
                  className="group relative overflow-hidden p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 bg-white/[0.015] backdrop-blur-xl"
                >
                  <NoiseLayer opacity={0.22} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDA100]">
                        {member.index} / Partner
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                        {member.role}
                      </span>
                    </div>

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#050507]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 35vw"
                        className="object-cover object-top grayscale-[45%] contrast-[1.08] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/75 via-transparent to-transparent" />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {member.name}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-white/65">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            05 / UNANIM-STYLE CLOSING & BOOK A CALL DOCK
           ================================================================ */}
        <section className="relative w-full">
          <div className="w-full relative overflow-hidden bg-white/[0.025] backdrop-blur-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(50% 95% at 0% 100%, rgba(237, 161, 0, 0.22), transparent 72%), radial-gradient(50% 95% at 100% 0%, rgba(58, 130, 164, 0.24), transparent 72%)",
              }}
            />
            <NoiseLayer opacity={0.3} />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDA100] block mb-4">
                  {CLOSING.eyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-white max-w-2xl">
                  {CLOSING.heading}
                </h2>
                <p className="mt-5 font-sans text-base text-white/70 max-w-xl leading-relaxed">
                  {CLOSING.description}
                </p>
              </div>

              <div className="lg:col-span-4 p-8 sm:p-12 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <Link
                    href={CLOSING.primaryAction.href}
                    className="group inline-flex items-center justify-between gap-4 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_32px_rgba(255,107,26,0.32)] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <span>{CLOSING.primaryAction.label}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href={CLOSING.secondaryAction.href}
                    className="group inline-flex items-center justify-between gap-4 rounded-full border border-white/20 bg-white/[0.05] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.1]"
                  >
                    <span>{CLOSING.secondaryAction.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#3A82A4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>

                <div className="pt-5 border-t border-white/[0.1] flex flex-col gap-1.5 font-mono text-[11px] text-white/65">
                  <a
                    href={`mailto:${CLOSING.directContact.email}`}
                    className="hover:text-[#EDA100] transition-colors"
                  >
                    {CLOSING.directContact.email}
                  </a>
                  <a
                    href={CLOSING.directContact.phoneHref}
                    className="hover:text-[#3A82A4] transition-colors"
                  >
                    {CLOSING.directContact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
