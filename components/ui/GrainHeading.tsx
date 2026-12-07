import React from "react"
import { cn } from "@/components/utils"

export const HEADING_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const DEFAULT_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(255,152,102,0.72) 38%, rgba(171,50,0,0.9) 72%, rgba(255,255,255,0.22) 100%)"

export interface GrainHeadingProps {
  children: React.ReactNode
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "p"
  gradient?: string
  stroke?: string
  className?: string
  style?: React.CSSProperties
}

export function GrainHeading({
  children,
  as: Component = "h2",
  gradient = DEFAULT_GRADIENT,
  stroke = "1px rgba(255, 255, 255, 0.28)",
  className,
  style,
}: GrainHeadingProps) {
  return (
    <Component
      className={cn(
        "inline-block whitespace-nowrap px-3 py-1 text-[clamp(1.6rem,4.5vw,3.75rem)] font-black uppercase tracking-tight leading-tight font-anton bg-clip-text text-transparent drop-shadow-[0_12px_32px_rgba(171,50,0,0.4)]",
        className
      )}
      style={{
        backgroundImage: `${HEADING_GRAIN_URI}, ${gradient}`,
        backgroundSize: "140px 140px, 100% 100%",
        backgroundBlendMode: "overlay, normal",
        WebkitTextStroke: stroke,
        ...style,
      }}
    >
      {children}
    </Component>
  )
}
