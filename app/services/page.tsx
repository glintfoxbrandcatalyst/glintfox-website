import React from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { GlassyNoiseCard, STRONG_WHITE_GRAIN_URI } from "@/components/services/ServiceThemeServer"
import { ArrowRight, Film, Box, PenTool, Terminal, Globe, Share2, Compass } from "lucide-react"
import servicesContent from "@/content/services.json"

export const metadata: Metadata = {
  title: servicesContent.metadata?.title ?? "Services | Glintfox Brand Catalyst",
  description:
    servicesContent.metadata?.description ??
    "Explore our full suite of cinematography, CGI, brand design, web development, PR, social media, and DVC marketing services.",
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  cinematography: Film,
  "cgi-animation": Box,
  "brand-design": PenTool,
  "web-development": Terminal,
  "pr-management": Globe,
  "social-media": Share2,
  "dvc-marketing": Compass,
}

const SERVICES_HEADER = servicesContent.sections.header
const SERVICES_CATALOG = servicesContent.sections.catalog.items.map((item) => ({
  ...item,
  desc: item.description,
  icon: SERVICE_ICONS[item.id] ?? Film,
}))

const SERVICES_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(255,212,130,0.82) 38%, rgba(237,161,0,0.92) 72%, rgba(255,255,255,0.22) 100%)"

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-brand-accent/30 selection:text-foreground overflow-x-clip">
      {/* Unclipped signature ambient blurred radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: [
            "radial-gradient(62% 45% at 14% 16%, rgba(237, 161, 0, 0.13) 0%, transparent 70%)",
            "radial-gradient(56% 45% at 88% 42%, rgba(58, 130, 164, 0.14) 0%, transparent 72%)",
            "radial-gradient(52% 46% at 50% 88%, rgba(171, 50, 0, 0.12) 0%, transparent 72%)",
          ].join(", "),
        }}
      />

      {/* Subtle grained backdrop texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden opacity-[0.12] mix-blend-overlay md:block"
        style={{
          backgroundImage: HEADING_GRAIN_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "190px 190px",
        }}
      />

      <main className="flex-grow pt-28 md:pt-36 pb-24 md:pb-36 relative z-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 md:mb-24">
            <Badge
              variant="outline"
              className="mb-5 border-[#EDA100]/50 bg-[#EDA100]/15 text-[#ffd26a] font-mono tracking-widest text-[10px] uppercase px-4 py-1.5"
            >
              {SERVICES_HEADER.badge}
            </Badge>

            <GrainHeading
              as="h1"
              gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)"
              className="whitespace-normal max-w-4xl px-2 py-0 font-display font-black uppercase text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.92] tracking-tight"
              style={{
                backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.9) 14%, rgba(220, 224, 232, 0.88) 54%, #ffffff 100%)`,
                backgroundSize: "110px 110px, 100% 100%",
                backgroundBlendMode: "multiply, normal",
              }}
            >
              {SERVICES_HEADER.headline.line1}
            </GrainHeading>

            <GrainHeading
              as="span"
              gradient={SERVICES_GRADIENT}
              className="whitespace-normal max-w-4xl px-2 py-0 font-display font-black uppercase text-[clamp(2.5rem,7vw,5.4rem)] leading-[0.94] tracking-tight"
            >
              {SERVICES_HEADER.headline.outlined}
            </GrainHeading>

            <p className="mt-6 text-sm sm:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
              {SERVICES_HEADER.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {SERVICES_CATALOG.map((srv, idx) => {
              const IconComponent = srv.icon
              const accentColor = srv.color === "#E38900" ? "#3A82A4" : srv.color
              return (
                <Link key={srv.id} href={`/services/${srv.id}`} className="group flex">
                  <GlassyNoiseCard
                    accentHex={accentColor}
                    className="w-full p-6 flex flex-col justify-between"
                  >
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex justify-between items-center mb-5">
                          <Badge
                            variant="outline"
                            className="border-white/15 text-foreground-muted font-mono tracking-wider text-[9px] uppercase px-2.5 py-1 bg-white/[0.04]"
                          >
                            {srv.tag}
                          </Badge>
                          <span className="font-anton text-lg text-foreground-subtle group-hover:text-foreground-muted transition-colors">
                            0{idx + 1}
                          </span>
                        </div>

                        <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black/50 relative mb-6">
                          <Image
                            src={srv.image}
                            alt={srv.title}
                            fill
                            priority={idx < 2}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-center gap-3 mb-3.5">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/15 bg-white/[0.06] md:backdrop-blur-md transition-colors duration-300"
                          >
                            <IconComponent className="w-5 h-5" style={{ color: srv.color }} />
                          </div>
                          <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-foreground group-hover:text-white transition-colors duration-300">
                            {srv.title}
                          </h3>
                        </div>

                        <p className="text-foreground-secondary text-xs sm:text-sm font-sans leading-relaxed font-medium mb-7">
                          {srv.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-[10px] sm:text-xs font-bold tracking-widest text-foreground-muted group-hover:text-white transition-colors uppercase">
                          {servicesContent.sections.catalog.actionLabel}
                        </span>
                        <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center bg-white/[0.05] group-hover:bg-white/15 group-hover:border-white/30 transition-all duration-300">
                          <ArrowRight className="w-4 h-4 text-foreground-secondary group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    </div>
                  </GlassyNoiseCard>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
