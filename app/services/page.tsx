import React from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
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

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-brand-accent/30 selection:text-foreground overflow-x-clip">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <main className="flex-grow pt-28 md:pt-36 pb-24 md:pb-36 relative z-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20 md:mb-28">
            <Badge
              variant="outline"
              className="mb-4 font-mono tracking-widest text-[10px] uppercase px-4 py-1.5"
            >
              {SERVICES_HEADER.badge}
            </Badge>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-foreground leading-tight font-anton max-w-4xl">
              {SERVICES_HEADER.headline.line1} <br />
              <span className="text-foreground/75">
                {SERVICES_HEADER.headline.outlined}
              </span>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
              {SERVICES_HEADER.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6">
            {SERVICES_CATALOG.map((srv, idx) => {
              const IconComponent = srv.icon
              const hoverColor = srv.color === "#E38900" ? "#3A82A4" : srv.color
              return (
                <Link key={srv.id} href={`/services/${srv.id}`} className="group flex">
                  <div className="w-full bg-surface/90 md:backdrop-blur-xl border border-border rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-white/25 relative flex flex-col justify-between overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${hoverColor} 0%, transparent 70%)`,
                      }}
                    />

                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <Badge
                          variant="outline"
                          className="border-border text-foreground-muted font-mono tracking-wider text-[9px] uppercase px-2.5 py-1 bg-surface-glass"
                        >
                          {srv.tag}
                        </Badge>
                        <span className="font-anton text-lg text-foreground-subtle group-hover:text-foreground-muted transition-colors">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-background-elevated border border-border relative mb-6">
                        <Image
                          src={srv.image}
                          alt={srv.title}
                          fill
                          priority={idx < 2}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-300"
                          style={{
                            borderColor: `${srv.color}45`,
                            backgroundColor: `${srv.color}18`,
                          }}
                        >
                          <IconComponent className="w-5 h-5" style={{ color: srv.color }} />
                        </div>
                        <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-foreground group-hover:text-accent-hover transition-colors duration-300">
                          {srv.title}
                        </h3>
                      </div>

                      <p className="text-foreground-secondary text-xs sm:text-sm font-sans leading-relaxed font-medium mb-8">
                        {srv.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-[10px] sm:text-xs font-bold tracking-widest text-foreground-muted group-hover:text-accent-hover transition-colors uppercase">
                        {servicesContent.sections.catalog.actionLabel}
                      </span>
                      <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center bg-surface-glass group-hover:bg-accent-hover group-hover:border-accent-hover transition-all duration-300">
                        <ArrowRight className="w-4 h-4 text-foreground-secondary group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
