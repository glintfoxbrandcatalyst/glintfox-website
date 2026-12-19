import React from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { PlayCircle, TrendingUp, BarChart3, Quote, Tv, Scissors, Magnet, Megaphone } from "lucide-react"
import dvcContent from "@/content/services/dvc-marketing.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemeServer"

const {
  hero: HERO,
  showcase: SHOWCASE,
  capabilities: CAPABILITIES,
  stats: STATS,
  editorialQuote: EDITORIAL_QUOTE,
  cta: CTA,
} = dvcContent.sections

const EMBER_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(255,152,102,0.78) 38%, rgba(171,50,0,0.95) 72%, rgba(255,255,255,0.25) 100%)"
const EMBER_BADGE_CLASS = "border-[#AB3200]/60 bg-[#AB3200]/20 text-[#ff8b5c]"
const STAT_ICONS = [TrendingUp, PlayCircle, BarChart3]
const DOMAIN_ICONS_BY_TITLE: Record<string, React.ComponentType<{ className?: string }>> = {
  "YouTube & OTT Ad Strategy": Tv,
  "Platform-Specific Ad Cutdowns": Scissors,
  "Hook & Retention Engineering": Magnet,
  "Video SEO & Paid Promotion": Megaphone,
}

export default function DvcMarketingPage() {
  const secondLineRaw = HERO.headline.outlined.trim()
  const hasTrailingDot = secondLineRaw.endsWith(".")
  const secondLineText = hasTrailingDot ? secondLineRaw.slice(0, -1) : secondLineRaw

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#AB3200]/40 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — HERO */}
        <section className="relative min-h-[86vh] md:min-h-[88vh] flex items-start md:items-end pt-32 pb-20 md:pt-44 md:pb-20 lg:pb-24 px-4 sm:px-7 lg:px-10 overflow-hidden bg-background">
          {/* Responsive Background Banner Images */}
          <Image
            src={HERO.bannerImages.mobile}
            alt={HERO.bannerImages.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom md:hidden select-none pointer-events-none"
          />
          <Image
            src={HERO.bannerImages.desktop}
            alt={HERO.bannerImages.alt}
            fill
            priority
            sizes="100vw"
            className="hidden md:block object-cover object-right select-none pointer-events-none"
          />

          {/* Left/Top readability scrim + subtle Crimson aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 md:hidden"
            style={{
              background:
                "linear-gradient(to bottom, rgba(5, 5, 7, 0.85) 0%, rgba(5, 5, 7, 0.45) 48%, rgba(5, 5, 7, 0.25) 75%, var(--background) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden md:block"
            style={{
              background:
                "linear-gradient(to right, rgba(5, 5, 7, 0.86) 0%, rgba(5, 5, 7, 0.56) 44%, rgba(5, 5, 7, 0.14) 76%, rgba(5, 5, 7, 0.28) 100%)",
            }}
          />

          {/* Bottom seamless fade into next section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-t from-background via-background/70 to-transparent"
          />

          <div className="w-full relative z-10">
            <div className="max-w-4xl text-left flex flex-col items-start">
              <div className="flex flex-col items-start">
                <GrainHeading
                  as="h1"
                  gradient="linear-gradient(to top, rgba(210, 216, 226, 0.92) 0%, #f4f2ee 48%, #ffffff 100%)"
                  className="whitespace-normal px-0 py-0 font-sans font-extrabold uppercase text-[clamp(3.25rem,8.4vw,7.5rem)] leading-[0.88] tracking-[-0.02em] drop-shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
                  style={{
                    backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, rgba(210, 216, 226, 0.92) 0%, #f4f2ee 48%, #ffffff 100%)`,
                    backgroundSize: "110px 110px, 100% 100%",
                    backgroundBlendMode: "multiply, normal",
                  }}
                >
                  {HERO.headline.line1}
                </GrainHeading>

                <GrainHeading
                  as="span"
                  gradient={EMBER_GRADIENT}
                  className="whitespace-normal px-0 py-0 font-sans font-extrabold uppercase text-[clamp(3.25rem,8.4vw,7.5rem)] leading-[0.9] tracking-[-0.02em] drop-shadow-[0_8px_32px_rgba(171,50,0,0.38)]"
                >
                  {secondLineText}
                  {hasTrailingDot && <span className="text-[#AB3200]">.</span>}
                </GrainHeading>
              </div>

              <p className="mt-6 text-base md:text-lg text-white/75 font-[family-name:var(--font-jakarta)] max-w-xl font-normal leading-relaxed">
                {HERO.description}
              </p>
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
                    <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${EMBER_BADGE_CLASS}`}>
                      {block.tag}
                    </Badge>
                    <GrainHeading
                      as="h3"
                      gradient={EMBER_GRADIENT}
                      className="whitespace-normal px-0 py-0 text-[clamp(1.6rem,3.2vw,2.6rem)]"
                    >
                      {block.title}
                    </GrainHeading>
                    <p className="mt-5 text-sm md:text-base text-foreground-secondary leading-relaxed font-sans font-medium">
                      {block.description}
                    </p>
                  </div>

                  <div
                    className={`lg:col-span-7 relative rounded-3xl overflow-hidden bg-neutral-950 p-3 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(171,50,0,0.45)] ${isEven ? "lg:order-2" : "lg:order-1"}`}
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
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 3 — DVC CAPABILITIES GLASSY GRID */}
        <section className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${EMBER_BADGE_CLASS}`}>
                {CAPABILITIES.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={EMBER_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.75rem,4.4vw,3.5rem)]"
              >
                {CAPABILITIES.heading}
              </GrainHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CAPABILITIES.domains.map((domain, idx) => {
                const DomainIcon = DOMAIN_ICONS_BY_TITLE[domain.title] ?? Tv
                return (
                  <GlassyNoiseCard key={domain.title} accentHex="#AB3200" className="p-8">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#ff8b5c]">
                        <DomainIcon className="w-5 h-5" />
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
                )
              })}
            </div>
          </div>
        </section>


        {/* SECTION 4 — GLASSY EDITORIAL QUOTE */}
        <section className="relative w-full py-20 bg-background px-6">
          <div className="max-w-4xl mx-auto">
            <GlassyNoiseCard accentHex="#AB3200" hoverLift={false} className="p-10 md:p-14 text-center">
              <div className="flex flex-col items-center">
                <Quote className="w-9 h-9 text-[#ff8b5c] opacity-80 mb-5" />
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
          badge={CTA.badge}
          heading={CTA.heading}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="171, 50, 0"
          gradient={EMBER_GRADIENT}
          badgeClassName={EMBER_BADGE_CLASS}
          buttonClassName="bg-[#AB3200] text-white border-[#AB3200] hover:bg-[#c93e06] hover:border-[#e05a24]"
        />
      </main>
    </div>
  )
}
