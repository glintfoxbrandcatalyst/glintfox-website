import React from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { Send, Award, CheckCircle, Camera } from "lucide-react"
import prContent from "@/content/services/pr-management.json"
import {
  GlassyNoiseCard,
  ServiceCtaSection,
  STRONG_WHITE_GRAIN_URI,
} from "./ServiceThemeServer"
import { ServiceProcessTimeline } from "./ServiceProcessTimeline"
import { PrCapabilitiesDeck } from "./PrCapabilitiesDeck"

const {
  hero: HERO,
  capabilities: CAPABILITIES,
  roadmap: ROADMAP,
  stats: STATS,
  cta: CTA,
} = prContent.sections

const GOLD_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(255,216,120,0.84) 38%, rgba(237,161,0,0.95) 72%, rgba(255,255,255,0.22) 100%)"
const GOLD_BADGE_CLASS = "border-[#EDA100]/60 bg-[#EDA100]/20 text-[#ffd26a]"
const STAT_ICONS = [Camera, CheckCircle, Award]

export default function PrManagementPage() {

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#EDA100]/30 selection:text-foreground overflow-x-clip">
      <main className="flex-grow">
        {/* SECTION 1 — EDITORIAL HERO WITH LUMINOUS GROWTH LINE BG */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-24 px-6 overflow-hidden bg-[#050507]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(54% 52% at 82% 72%, rgba(237, 161, 0, 0.18) 0%, rgba(171, 96, 0, 0.06) 45%, transparent 72%), radial-gradient(42% 38% at 20% 78%, rgba(237, 161, 0, 0.1) 0%, transparent 68%)",
            }}
          />

          {/* Glowing S-Curve Growth Line Background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* Desktop S-Curve */}
            <svg
              viewBox="0 0 1440 760"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
              className="hidden md:block w-full h-full"
            >
              <defs>
                <linearGradient id="new-pr-growth-area" x1="50%" y1="15%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0.22" />
                  <stop offset="48%" stopColor="#EDA100" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="new-pr-growth-stroke" x1="0%" y1="60%" x2="100%" y2="20%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0.14" />
                  <stop offset="18%" stopColor="#EDA100" stopOpacity="0.52" />
                  <stop offset="52%" stopColor="#FFD26A" stopOpacity="0.92" />
                  <stop offset="82%" stopColor="#FFE9B0" stopOpacity="1" />
                  <stop offset="100%" stopColor="#FFF7DF" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="new-pr-growth-glow" x1="0%" y1="60%" x2="100%" y2="20%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0" />
                  <stop offset="20%" stopColor="#EDA100" stopOpacity="0.16" />
                  <stop offset="60%" stopColor="#EDA100" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#FFD26A" stopOpacity="0.44" />
                </linearGradient>
                <radialGradient id="new-pr-growth-orb" cx="35%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="32%" stopColor="#FFE7A8" />
                  <stop offset="70%" stopColor="#EDA100" />
                  <stop offset="100%" stopColor="#6E4400" />
                </radialGradient>
                <filter id="new-pr-growth-blur-wide" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="20" />
                </filter>
                <filter id="new-pr-growth-blur-mid" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>

              <path
                d="M -40 640 C 95 565, 195 580, 290 628 C 375 670, 465 658, 560 560 C 655 465, 745 495, 865 498 C 1015 502, 1110 325, 1240 250 C 1320 204, 1395 175, 1490 155 L 1490 800 L -40 800 Z"
                fill="url(#new-pr-growth-area)"
                opacity="0.75"
              />
              <path
                d="M -40 640 C 95 565, 195 580, 290 628 C 375 670, 465 658, 560 560 C 655 465, 745 495, 865 498 C 1015 502, 1110 325, 1240 250 C 1320 204, 1395 175, 1490 155"
                stroke="url(#new-pr-growth-glow)"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.32"
                filter="url(#new-pr-growth-blur-wide)"
              />
              <path
                d="M -40 640 C 95 565, 195 580, 290 628 C 375 670, 465 658, 560 560 C 655 465, 745 495, 865 498 C 1015 502, 1110 325, 1240 250 C 1320 204, 1395 175, 1490 155"
                stroke="url(#new-pr-growth-glow)"
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.38"
                filter="url(#new-pr-growth-blur-mid)"
              />
              <path
                d="M -40 640 C 95 565, 195 580, 290 628 C 375 670, 465 658, 560 560 C 655 465, 745 495, 865 498 C 1015 502, 1110 325, 1240 250 C 1320 204, 1395 175, 1490 155"
                stroke="url(#new-pr-growth-stroke)"
                strokeWidth="3.8"
                strokeLinecap="round"
                opacity="0.88"
              />
              <circle cx="865" cy="498" r="17" fill="url(#new-pr-growth-orb)" stroke="rgba(255, 248, 225, 0.7)" strokeWidth="1.25" />
            </svg>

            {/* Mobile S-Curve (proportioned for portrait screens so the full curve & orb stay visible) */}
            <svg
              viewBox="0 0 430 760"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
              className="block md:hidden w-full h-full"
            >
              <defs>
                <linearGradient id="new-pr-growth-area-mobile" x1="50%" y1="20%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0.2" />
                  <stop offset="55%" stopColor="#EDA100" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="new-pr-growth-stroke-mobile" x1="0%" y1="75%" x2="100%" y2="15%">
                  <stop offset="0%" stopColor="#EDA100" stopOpacity="0.2" />
                  <stop offset="28%" stopColor="#EDA100" stopOpacity="0.65" />
                  <stop offset="65%" stopColor="#FFD26A" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FFF7DF" stopOpacity="1" />
                </linearGradient>
                <radialGradient id="new-pr-growth-orb-mobile" cx="35%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="32%" stopColor="#FFE7A8" />
                  <stop offset="70%" stopColor="#EDA100" />
                  <stop offset="100%" stopColor="#6E4400" />
                </radialGradient>
              </defs>

              <path
                d="M -20 665 C 55 615, 115 655, 180 615 C 235 582, 265 538, 315 512 C 365 485, 395 270, 450 155 L 450 800 L -20 800 Z"
                fill="url(#new-pr-growth-area-mobile)"
                opacity="0.72"
              />
              <path
                d="M -20 665 C 55 615, 115 655, 180 615 C 235 582, 265 538, 315 512 C 365 485, 395 270, 450 155"
                stroke="url(#new-pr-growth-stroke-mobile)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />
              <circle
                cx="315"
                cy="512"
                r="12"
                fill="url(#new-pr-growth-orb-mobile)"
                stroke="rgba(255, 248, 225, 0.7)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] mix-blend-overlay"
            style={{
              backgroundImage: HEADING_GRAIN_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "190px 190px",
            }}
          />

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
            <Badge variant="outline" className={`mb-6 font-mono tracking-widest text-[10px] uppercase ${GOLD_BADGE_CLASS}`}>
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
              gradient={GOLD_GRADIENT}
              className="whitespace-normal px-2 py-0 font-display font-black uppercase text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.92] tracking-tight"
            >
              {HERO.headline.outlined}
            </GrainHeading>

            <p className="mt-8 text-sm md:text-lg text-foreground-secondary leading-relaxed font-sans max-w-2xl font-medium">
              {HERO.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={HERO.ctas[0]?.href ?? "/contact"}
                className="w-full sm:w-auto rounded-full bg-[#EDA100] text-[#050507] border border-[#EDA100] hover:bg-[#ffb724] font-bold px-8 py-4 uppercase text-xs tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              >
                {HERO.ctas[0]?.label} <Send className="w-4 h-4" />
              </Link>
              <a
                href="#capabilities"
                className="w-full sm:w-auto rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-8 py-4 uppercase text-xs tracking-wider inline-flex items-center justify-center transition-colors"
              >
                {HERO.ctas[1]?.label}
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 sm:h-24 bg-gradient-to-b from-transparent to-background"
          />
        </section>

        {/* SECTION 2 — CAPABILITIES GLASSY TAB DECK (Client Island) */}
        <section id="capabilities" className="relative w-full py-24 md:py-32 bg-background px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14 flex flex-col items-center">
              <Badge variant="outline" className={`mb-4 font-mono tracking-widest text-[10px] uppercase ${GOLD_BADGE_CLASS}`}>
                {CAPABILITIES.badge}
              </Badge>
              <GrainHeading
                as="h2"
                gradient={GOLD_GRADIENT}
                className="whitespace-normal px-2 text-[clamp(1.75rem,4.4vw,3.5rem)]"
              >
                {CAPABILITIES.heading}
              </GrainHeading>
            </div>

            <PrCapabilitiesDeck tabs={CAPABILITIES.tabs} />
          </div>
        </section>

        {/* SECTION 3 — OUTREACH ROADMAP TIMELINE */}
        <ServiceProcessTimeline
          badge={ROADMAP.badge}
          heading={ROADMAP.heading}
          steps={ROADMAP.steps.map((s) => ({ step: s.step, title: s.title, description: s.description }))}
          accentHex="#EDA100"
          accentLightHex="#ffd26a"
          gradient={GOLD_GRADIENT}
          badgeClassName={GOLD_BADGE_CLASS}
        />

        {/* SECTION 4 — GLASSY BOLD STATS */}
          {/* <section className="relative w-full py-20 bg-background px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {STATS.items.map((stat, idx) => {
                const IconComp = STAT_ICONS[idx % STAT_ICONS.length]
                return (
                  <GlassyNoiseCard key={stat.label} accentHex="#EDA100" className="p-8 text-center">
                    <span className="font-anton text-5xl md:text-6xl font-black text-[#EDA100] tracking-tight inline-block">
                      {stat.value}
                    </span>
                    <h4 className="mt-3 text-xs font-mono font-bold text-white/70 uppercase tracking-widest flex items-center justify-center gap-2">
                      <IconComp className="w-4 h-4 text-[#EDA100]" /> {stat.label}
                    </h4>
                  </GlassyNoiseCard>
                )
              })}
            </div>
          </section> */}

        {/* SECTION 5 — CTA */}
        <ServiceCtaSection
          heading={`${CTA.headline.line1} ${CTA.headline.outlined}`}
          description={CTA.description}
          buttonLabel={CTA.button.label}
          buttonHref={CTA.button.href}
          accentRgb="237, 161, 0"
          gradient={GOLD_GRADIENT}
          badgeClassName={GOLD_BADGE_CLASS}
          buttonClassName="bg-[#EDA100] text-[#050507] border-[#EDA100] hover:bg-[#ffb724]"
        />
      </main>
    </div>
  )
}
