"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { cn } from "@/components/utils"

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
  const containerRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const lineProgressRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    let rafId = 0

    const updateTimeline = () => {
      rafId = 0
      const listEl = listRef.current
      const progressLine = lineProgressRef.current
      const stepEls = stepsRef.current.filter(
        (el): el is HTMLDivElement => el !== null
      )

      if (!listEl || stepEls.length === 0) return

      const viewportH = window.innerHeight
      // Focal reading line slightly above vertical center
      const focalY = viewportH * 0.45

      // 1. Update vertical line progress smoothly on both mobile and desktop
      if (progressLine) {
        const listRect = listEl.getBoundingClientRect()
        const rawProgress = (focalY - listRect.top) / Math.max(1, listRect.height)
        const clamped = Math.max(0, Math.min(1, rawProgress))
        progressLine.style.transform = `scaleY(${clamped})`
      }

      // 2. Pick the step whose vertical center is closest to the focal line
      // Guarantees sequential 01 -> 02 -> 03 -> ... transitions without skipping steps
      let nextActive = 0
      let minDistance = Infinity
      for (let i = 0; i < stepEls.length; i++) {
        const rect = stepEls[i].getBoundingClientRect()
        const centerY = rect.top + rect.height / 2
        const dist = Math.abs(centerY - focalY)
        if (dist < minDistance) {
          minDistance = dist
          nextActive = i
        }
      }

      setActiveStep((prev) => (prev === nextActive ? prev : nextActive))
    }

    const onScrollOrResize = () => {
      if (rafId) return
      rafId = requestAnimationFrame(updateTimeline)
    }

    updateTimeline()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
    }
  }, [steps.length])

  const formatStep = (idx: number) =>
    steps[idx]?.step ?? String(idx + 1).padStart(2, "0")

  const totalLabel = String(steps.length).padStart(2, "0")
  const activeLabel = formatStep(activeStep)

  return (
    <section
      ref={containerRef}
      data-no-scroll-parallax
      className="relative w-full py-24 md:py-32 bg-background text-foreground px-6 md:px-12 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="col-span-1 lg:col-span-7 flex flex-col items-start relative">
          <Badge
            variant="outline"
            className={cn(
              "mb-5 font-mono tracking-widest text-[10px] uppercase",
              badgeClassName
            )}
          >
            {badge}
          </Badge>
          <GrainHeading
            as="h2"
            gradient={gradient}
            className="whitespace-normal px-0 mb-8 lg:mb-14 text-[clamp(1.75rem,4vw,3.4rem)]"
          >
            {heading}
          </GrainHeading>

          {/* Mobile & Tablet sticky live step number indicator */}
          <div className="lg:hidden sticky top-16 z-20 mb-8 w-full rounded-2xl border border-white/10 bg-background/90 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-2.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="inline-block font-anton text-3xl leading-none tracking-tight bg-clip-text text-transparent"
                  style={{
                    backgroundImage: gradient,
                  }}
                >
                  {activeLabel}
                </motion.span>
              </AnimatePresence>
              <span className="font-mono text-xs text-foreground-muted">
                / {totalLabel}
              </span>
            </div>
            <span className="truncate font-display text-xs font-bold uppercase tracking-wider text-foreground-secondary">
              {steps[activeStep]?.title}
            </span>
          </div>

          <div
            ref={listRef}
            className="relative w-full pl-6 md:pl-10 flex flex-col gap-14 md:gap-20"
          >
            <div className="absolute top-0 bottom-0 left-[18px] w-[2px] bg-white/10 rounded-full" />
            <div
              ref={lineProgressRef}
              className="absolute top-0 left-[18px] w-[2px] rounded-full origin-top h-full will-change-transform"
              style={{
                transform: "scaleY(0)",
                background: `linear-gradient(to bottom, ${accentHex}, ${accentLightHex}, ${accentHex})`,
              }}
            />

            {steps.map((item, idx) => {
              const isActive = activeStep === idx
              const isPassed = idx <= activeStep
              return (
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
                      borderColor: isPassed ? accentLightHex : undefined,
                    }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor: isActive
                          ? accentLightHex
                          : isPassed
                            ? accentHex
                            : "rgba(255,255,255,0.45)",
                      }}
                    />
                  </div>

                  <div className="flex flex-col md:flex-row gap-4 items-start pl-4 md:pl-6 w-full">
                    <span
                      className="font-anton text-2xl md:text-3xl tracking-wide font-black mt-[-4px] transition-colors duration-300"
                      style={{
                        color: isActive ? accentLightHex : undefined,
                      }}
                    >
                      {formatStep(idx)}
                    </span>
                    <div className="flex flex-col items-start max-w-xl">
                      <h3
                        className={cn(
                          "font-display font-black text-xl uppercase tracking-wider mb-2 transition-colors duration-300",
                          isActive ? "text-foreground" : "text-foreground/75"
                        )}
                      >
                        {item.title}
                      </h3>
                      <p className="text-foreground-secondary font-sans text-sm font-medium leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Desktop sticky oversized step number */}
        <div className="hidden lg:flex lg:col-span-5 sticky top-40 h-[55vh] items-center justify-center pointer-events-none select-none overflow-visible">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(50% 50% at 50% 50%, ${accentHex}2a 0%, transparent 72%)`,
            }}
          />
          <AnimatePresence mode="wait">
            <motion.span
              key={activeStep}
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 1.04 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="relative z-10 inline-block px-8 py-2 font-anton text-[20vw] leading-none tracking-tighter bg-clip-text text-transparent"
              style={{
                backgroundImage: `${HEADING_GRAIN_URI}, ${gradient}`,
                backgroundSize: "140px 140px, 100% 100%",
                backgroundBlendMode: "overlay, normal",
                filter: `drop-shadow(0 14px 36px ${accentHex}55)`,
              }}
            >
              {activeLabel}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
