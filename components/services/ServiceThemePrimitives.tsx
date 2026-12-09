"use client"

import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { cn } from "@/components/utils"

gsap.registerPlugin(ScrollTrigger)

export const STRONG_WHITE_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncG type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncB type='linear' slope='0.65' intercept='0.48'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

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
    <motion.div
      whileHover={
        hoverLift
          ? {
              y: -6,
              borderColor: accentHex,
              boxShadow: `0 22px 54px -12px ${accentHex}45, inset 0 1px 0 rgba(255,255,255,0.28)`,
            }
          : undefined
      }
      className={cn(
        "relative group overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/45 border border-white/[0.14] backdrop-blur-2xl shadow-[0_20px_54px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300",
        className
      )}
    >
      {/* Directional glass refraction glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(68% 72% at 6% 4%, ${accentHex}24 0%, transparent 72%), radial-gradient(50% 60% at 96% 100%, ${accentHex}16 0%, transparent 72%)`,
        }}
      />

      {/* Analog noisy grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.26] mix-blend-overlay"
        style={{
          backgroundImage: HEADING_GRAIN_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "165px 165px",
          filter: "contrast(160%) brightness(105%)",
        }}
      />

      {/* Top glass specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}

export interface ServiceProcessTimelineProps {
  badge: string
  heading: string
  steps: { step?: string; title: string; description: string }[]
  accentHex: string
  accentLightHex: string
  gradient: string
  badgeClassName: string
}

export function ServiceProcessTimeline({
  badge,
  heading,
  steps,
  accentHex,
  accentLightHex,
  gradient,
  badgeClassName,
}: ServiceProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineProgressRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    const progressLine = lineProgressRef.current
    const stepEls = stepsRef.current.filter((el): el is HTMLDivElement => el !== null)
    if (!container || !progressLine || stepEls.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 40%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      )

      stepEls.forEach((stepEl, idx) => {
        ScrollTrigger.create({
          trigger: stepEl,
          start: "top 58%",
          end: "bottom 35%",
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        })
      })
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 md:py-32 bg-background text-foreground px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="col-span-1 lg:col-span-7 flex flex-col items-start relative">
          <Badge variant="outline" className={cn("mb-5 font-mono tracking-widest text-[10px] uppercase", badgeClassName)}>
            {badge}
          </Badge>
          <GrainHeading
            as="h2"
            gradient={gradient}
            className="whitespace-normal px-0 mb-14 text-[clamp(1.75rem,4vw,3.4rem)]"
          >
            {heading}
          </GrainHeading>

          <div className="relative w-full pl-6 md:pl-10 flex flex-col gap-14 md:gap-20">
            <div className="absolute top-0 bottom-0 left-[18px] w-[2px] bg-white/10 rounded-full" />
            <div
              ref={lineProgressRef}
              className="absolute top-0 left-[18px] w-[2px] rounded-full origin-top h-full scale-y-0"
              style={{
                background: `linear-gradient(to bottom, ${accentHex}, ${accentLightHex}, ${accentHex})`,
              }}
            />

            {steps.map((item, idx) => (
              <div
                key={item.title}
                ref={(el) => {
                  stepsRef.current[idx] = el
                }}
                className="relative flex items-start gap-6 group"
              >
                <div
                  className="absolute left-[-24px] md:left-[-28px] top-1.5 w-[14px] h-[14px] rounded-full bg-background border-2 border-white/25 transition-colors duration-300 z-10 flex items-center justify-center"
                  style={{
                    borderColor: activeStep === idx ? accentLightHex : undefined,
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                    style={{
                      backgroundColor: activeStep === idx ? accentLightHex : "rgba(255,255,255,0.45)",
                    }}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start pl-4 md:pl-6 w-full">
                  <span className="font-anton text-2xl md:text-3xl text-foreground-subtle tracking-wide font-black mt-[-4px]">
                    {item.step ?? `0${idx + 1}`}
                  </span>
                  <div className="flex flex-col items-start max-w-xl">
                    <h3 className="font-display font-black text-xl uppercase tracking-wider text-foreground mb-2 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-foreground-secondary font-sans text-sm font-medium leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Giant Grainy Number (Cinematography signature) */}
        <div className="hidden lg:flex lg:col-span-5 justify-center items-center sticky top-[28%] h-[360px] pointer-events-none select-none">
          <AnimatePresence mode="wait">
            <motion.span
              key={activeStep}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 0.92, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="relative z-10 inline-block px-8 py-2 font-anton text-[20vw] leading-none tracking-tighter bg-clip-text text-transparent"
              style={{
                backgroundImage: `${HEADING_GRAIN_URI}, ${gradient}`,
                backgroundSize: "140px 140px, 100% 100%",
                backgroundBlendMode: "overlay, normal",
                WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.26)",
                filter: `drop-shadow(0 14px 36px ${accentHex}55)`,
              }}
            >
              0{activeStep + 1}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </section>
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
  badgeClassName: string
  buttonClassName: string
  icon?: React.ReactNode
}

export function ServiceCtaSection({
  badge = "LET'S COLLABORATE",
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
    <section className="relative w-full py-28 md:py-36 bg-background px-6 text-center">
      {/* Unclipped smooth radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(42% 48% at 50% 50%, rgba(${accentRgb}, 0.24) 0%, rgba(${accentRgb}, 0.08) 45%, transparent 75%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage: HEADING_GRAIN_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
      >
        {badge && (
          <Badge variant="outline" className={cn("mb-6 font-mono tracking-widest text-[10px] uppercase", badgeClassName)}>
            {badge}
          </Badge>
        )}

        <GrainHeading
          as="h2"
          gradient={gradient}
          className="whitespace-normal px-2 py-1 text-[clamp(1.85rem,4.8vw,4rem)]"
        >
          {heading}
        </GrainHeading>

        {subheadline && (
          <p className="mt-5 font-display text-base md:text-lg font-bold text-white">
            {subheadline}
          </p>
        )}

        <p className="mt-4 text-sm md:text-base text-foreground-secondary font-sans max-w-xl font-medium leading-relaxed">
          {description}
        </p>

        <div className="mt-10">
          <Button
            variant="primary"
            className={cn("rounded-full font-bold px-8 py-4 cursor-pointer flex items-center gap-2", buttonClassName)}
            onClick={() => {
              window.location.href = buttonHref
            }}
          >
            {buttonLabel} {icon ?? <ArrowRight className="w-4 h-4" />}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
