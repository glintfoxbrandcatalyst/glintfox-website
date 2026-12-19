import React from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { cn } from "@/components/utils"

export const STRONG_WHITE_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncG type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncB type='linear' slope='0.65' intercept='0.48'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export interface GlassyNoiseCardProps {
  children: React.ReactNode
  accentHex: string
  className?: string
  hoverLift?: boolean
}

export function GlassyNoiseCard({
  children,
  accentHex,
  className,
  hoverLift = true,
}: GlassyNoiseCardProps) {
  return (
    <div
      className={cn(
        "relative group overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/45 border border-white/[0.14] md:backdrop-blur-xl shadow-[0_18px_46px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300",
        hoverLift && "hover:-translate-y-1.5 hover:border-white/[0.24]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(68% 72% at 6% 4%, ${accentHex}24 0%, transparent 72%), radial-gradient(50% 60% at 96% 100%, ${accentHex}16 0%, transparent 72%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.26] mix-blend-overlay"
        style={{
          backgroundImage: HEADING_GRAIN_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "165px 165px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

export interface ServiceCtaSectionProps {
  badge?: string
  heading: string
  subheadline?: string
  description: string
  buttonLabel: string
  buttonHref: string
  accentRgb: string
  gradient: string
  badgeClassName?: string
  buttonClassName: string
  icon?: React.ReactNode
}

export function ServiceCtaSection({
  badge,
  heading,
  subheadline,
  description,
  buttonLabel,
  buttonHref,
  accentRgb,
  gradient,
  badgeClassName,
  buttonClassName,
  icon,
}: ServiceCtaSectionProps) {
  return (
    <section className="relative w-full py-28 md:py-40 bg-background text-foreground px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(52% 46% at 50% 50%, rgba(${accentRgb}, 0.24) 0%, rgba(${accentRgb}, 0.08) 44%, transparent 74%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage: HEADING_GRAIN_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {badge && (
          <Badge variant="outline" className={cn("mb-6 font-mono tracking-widest text-[10px] uppercase", badgeClassName)}>
            {badge}
          </Badge>
        )}

        <GrainHeading
          as="h2"
          gradient={gradient}
          className="whitespace-normal px-2 py-1 text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] mb-6"
        >
          {heading}
        </GrainHeading>

        {subheadline && (
          <p className="font-display font-bold text-lg md:text-2xl uppercase tracking-wide text-white/90 mb-4">
            {subheadline}
          </p>
        )}

        <p className="text-foreground-secondary font-sans text-sm sm:text-base max-w-lg mb-10 leading-relaxed font-medium">
          {description}
        </p>

        <Link
          href={buttonHref}
          className={cn(
            "inline-flex items-center justify-center rounded-full px-10 py-4 text-sm font-bold shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer gap-2 border",
            buttonClassName
          )}
        >
          <span>{buttonLabel}</span>
          {icon}
        </Link>
      </div>
    </section>
  )
}
