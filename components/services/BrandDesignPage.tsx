import React from "react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { ArrowUpRight, Eye, PenTool, Briefcase, Award } from "lucide-react"
import brandDesignContent from "@/content/services/brand-design.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemeServer"
import { BrandDesignDomains } from "./BrandDesignDomains"

const {
  hero: HERO,
  heroAndShowcase: HERO_SHOWCASE,
  coreDomains: CORE_DOMAINS,
  stats: STATS,
  cta: CTA,
} = brandDesignContent.sections

const PLUM_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(224,168,227,0.82) 38%, rgba(168,82,173,0.92) 72%, rgba(255,255,255,0.22) 100%)"
const PLUM_BADGE_CLASS = "border-[#a852ad]/60 bg-[#461248]/45 text-[#e0a8e3]"
const STAT_ICONS = [Briefcase, Award, Eye]

const HERO_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
    >
      <path d="M1.5 1.5L12.5 5.8L7.2 7.6L5.4 12.8L1.5 1.5Z" fill={color} />
    </svg>
  )
}

export default function BrandDesignPage() {
  const pillLabels = HERO_SHOWCASE.brandWork.map((w) => w.title)

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#a852ad]/40 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — EDITORIAL WIREFRAME HERO */}
        <section className="relative w-full min-h-[88vh] flex flex-col items-center justify-center bg-background text-white pt-28 pb-20 md:pt-32 md:pb-24 px-5 sm:px-8">
          {/* Bottom Royal Plum Horizon Glow (matching Growaz atmospheric fade) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(90% 48% at 50% 96%, rgba(168, 82, 173, 0.34) 0%, rgba(70, 18, 72, 0.24) 36%, rgba(5, 5, 7, 0) 74%)",
            }}
          />

          {/* Tactile monochrome noise grain across hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.14] mix-blend-overlay"
            style={{
              backgroundImage: HERO_GRAIN_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "180px 180px",
            }}
          />

          {/* Seamless bottom edge merge into next section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-t from-background to-transparent"
          />

          <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
            {/* Rectangular Artboard Frame with 4 Corner Nodes */}
            <div className="relative w-full border border-[#a852ad]/35 bg-[#09060b]/35 px-6 py-14 sm:px-14 sm:py-20 md:px-20 md:py-24 text-center">
              {/* 4 Square Corner Anchor Nodes */}
              <span aria-hidden="true" className="absolute -top-1 -left-1 h-2 w-2 bg-[#a852ad]" />
              <span aria-hidden="true" className="absolute -top-1 -right-1 h-2 w-2 bg-[#a852ad]" />
              <span aria-hidden="true" className="absolute -bottom-1 -left-1 h-2 w-2 bg-[#a852ad]" />
              <span aria-hidden="true" className="absolute -bottom-1 -right-1 h-2 w-2 bg-[#a852ad]" />

              {/* Floating Cursor Pill 1 — Left (Royal Plum) */}
              {pillLabels[0] && (
                <div className="hidden sm:flex items-start gap-1 absolute -left-5 md:-left-10 bottom-[26%] z-20 pointer-events-none select-none">
                  <span className="mt-2 rounded-full bg-[#a852ad] px-4 py-1.5 text-[11px] font-semibold tracking-wide text-white shadow-[0_8px_24px_rgba(168,82,173,0.45)]">
                    {pillLabels[0]}
                  </span>
                  <div className="-scale-x-100">
                    <CursorArrow color="#a852ad" />
                  </div>
                </div>
              )}

              {/* Floating Cursor Pill 2 — Top Right (Crisp White) */}
              {pillLabels[1] && (
                <div className="hidden sm:flex items-start gap-1 absolute -right-4 md:-right-10 top-[24%] z-20 pointer-events-none select-none">
                  <CursorArrow color="#ffffff" />
                  <span className="mt-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#050507] shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                    {pillLabels[1]}
                  </span>
                </div>
              )}

              {/* Floating Cursor Pill 3 — Bottom Right (Soft Orchid) */}
              {pillLabels[2] && (
                <div className="hidden sm:flex items-start gap-1 absolute right-[8%] md:right-[14%] -bottom-5 z-20 pointer-events-none select-none">
                  <CursorArrow color="#f0d4f2" />
                  <span className="mt-2 rounded-full bg-[#f0d4f2] px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#240926] shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                    {pillLabels[2]}
                  </span>
                </div>
              )}

              {/* Centered Editorial Two-Line Display Headline */}
              <div className="flex flex-col items-center">
                <GrainHeading
                  as="h1"
                  gradient="linear-gradient(to top, #c4c9d4 0%, #f1f3f7 45%, #ffffff 100%)"
                  className="whitespace-normal px-2 py-0 font-display font-black text-[clamp(2.5rem,7.2vw,5.4rem)] leading-[0.98] tracking-tight normal-case drop-shadow-[0_10px_32px_rgba(0,0,0,0.6)]"
                  style={{
                    backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, #c4c9d4 0%, #f1f3f7 45%, #ffffff 100%)`,
                    backgroundSize: "110px 110px, 100% 100%",
                    backgroundBlendMode: "multiply, normal",
                  }}
                >
                  {HERO.headline.line1}
                </GrainHeading>

                <GrainHeading
                  as="span"
                  gradient={PLUM_GRADIENT}
                  className="whitespace-normal px-3 py-0 font-display font-black italic text-[clamp(2.5rem,7.2vw,5.4rem)] leading-[1.02] tracking-tight normal-case drop-shadow-[0_10px_32px_rgba(168,82,173,0.35)]"
                >
                  {HERO.headline.highlight}
                </GrainHeading>
              </div>

              {/* Hero Description */}
              <p className="mt-6 mx-auto max-w-xl text-xs sm:text-sm md:text-base text-white/75 font-sans font-normal leading-relaxed">
                {HERO.description}
              </p>

              {/* Mobile Pills Row */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:hidden">
                {pillLabels.map((label, idx) => (
                  <span
                    key={label}
                    className={
                      idx === 0
                        ? "rounded-full bg-[#a852ad] px-3 py-1 text-[10px] font-semibold text-white"
                        : idx === 1
                          ? "rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#050507]"
                          : "rounded-full bg-[#f0d4f2] px-3 py-1 text-[10px] font-semibold text-[#240926]"
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Capsule CTA Below Frame */}
            <div className="mt-8 sm:mt-10 flex justify-center">
              <Link
                href={HERO_SHOWCASE.sidebar.cta.href}
                className="group inline-flex items-center gap-3.5 rounded-full border border-[#a852ad]/45 bg-[#120814]/85 p-1.5 pr-6 text-xs font-bold uppercase tracking-[0.14em] text-white md:backdrop-blur-md shadow-[0_12px_36px_rgba(168,82,173,0.28)] transition-all duration-300 hover:scale-[1.03] hover:border-[#e0a8e3]/75"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#c86dcf] to-[#6d2470] text-white shadow-inner transition-transform duration-300 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span>{HERO_SHOWCASE.sidebar.cta.label}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 2 — STICKY SIDEBAR + BORDERLESS SHOWCASE */}
        <section className="relative w-full py-24 md:py-32 px-6 bg-background">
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
                as="h2"
                gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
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
                <Link
                  href={HERO_SHOWCASE.sidebar.cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6d2470] text-white border border-[#a852ad]/60 hover:bg-[#8b3a8f] font-bold px-8 py-4 transition-colors"
                >
                  {HERO_SHOWCASE.sidebar.cta.label} <PenTool className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Borderless Brand Showcase Cards (BTS Gallery style) */}
            <div className="lg:col-span-7 flex flex-col gap-12 md:gap-16 pl-0 lg:pl-6">
              {HERO_SHOWCASE.brandWork.map((work) => (
                <div
                  key={work.title}
                  className="group relative rounded-3xl overflow-hidden bg-neutral-950 p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(168,82,173,0.42)] flex flex-col"
                >
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-neutral-900">
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-70" />
                    <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest bg-black/60 md:backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3 — CORE DOMAINS (Client Island) */}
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

            <BrandDesignDomains items={CORE_DOMAINS.items} />
          </div>
        </section>

        {/* SECTION 3 — GLASSY NOISY STATS */}
        {/* <section className="relative w-full py-20 bg-background px-6">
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
        </section> */}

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
