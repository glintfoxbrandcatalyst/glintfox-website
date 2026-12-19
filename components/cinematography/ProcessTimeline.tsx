"use client"

import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/components/utils"
import cinematographyContent from "@/content/services/cinematography.json"

const NUMBER_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const EMBER_GRADIENT =
  "linear-gradient(145deg, rgba(255,255,255,0.72) 0%, rgba(255,152,102,0.58) 38%, rgba(171,50,0,0.82) 72%, rgba(255,255,255,0.16) 100%)"

const PROCESS = cinematographyContent.sections.processTimeline
const STEPS = PROCESS.steps.map((s) => ({ title: s.title, desc: s.description }))

export default function ProcessTimeline() {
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
      const focalY = viewportH * 0.45

      // 1. Update vertical line progress smoothly on both mobile and desktop
      if (progressLine) {
        const listRect = listEl.getBoundingClientRect()
        const rawProgress = (focalY - listRect.top) / Math.max(1, listRect.height)
        const clamped = Math.max(0, Math.min(1, rawProgress))
        progressLine.style.transform = `scaleY(${clamped})`
      }

      // 2. Pick the step whose vertical center is closest to the focal line
      // Guarantees sequential 01 -> 02 -> 03 -> ... transitions without skipping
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
  }, [])

  const formatStep = (idx: number) => String(idx + 1).padStart(2, "0")
  const activeLabel = formatStep(activeStep)
  const totalLabel = String(STEPS.length).padStart(2, "0")

  return (
    <section
      id="process-timeline"
      data-no-scroll-parallax
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 md:py-36 bg-background text-foreground px-4 sm:px-6 md:px-12 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left column: Badge, Title & Vertical Timeline */}
        <div className="col-span-1 lg:col-span-7 flex flex-col items-start relative">
          <Badge
            variant="outline"
            className="mb-5 md:mb-6 border-[#AB3200]/60 bg-[#AB3200]/20 text-[#ff8b5c] font-mono tracking-widest text-[10px] uppercase"
          >
            {PROCESS.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-foreground tracking-tight leading-none font-anton mb-8 lg:mb-16">
            {PROCESS.heading}
          </h2>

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
                  style={{ backgroundImage: EMBER_GRADIENT }}
                >
                  {activeLabel}
                </motion.span>
              </AnimatePresence>
              <span className="font-mono text-xs text-foreground-muted">
                / {totalLabel}
              </span>
            </div>
            <span className="truncate font-display text-xs font-bold uppercase tracking-wider text-foreground-secondary">
              {STEPS[activeStep]?.title}
            </span>
          </div>

          {/* Timeline Wrapper */}
          <div
            ref={listRef}
            className="relative w-full pl-8 md:pl-10 flex flex-col gap-10 sm:gap-14 md:gap-24"
          >
            {/* Background static line */}
            <div className="absolute top-0 bottom-0 left-[18px] w-[2px] bg-border rounded-full" />

            {/* Progressive filled line on both mobile and desktop */}
            <div
              ref={lineProgressRef}
              className="absolute top-0 left-[18px] w-[2px] bg-gradient-to-b from-[#AB3200] via-[#e05a24] to-[#AB3200] rounded-full origin-top h-full will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />

            {/* Steps list */}
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx
              const isPassed = idx <= activeStep
              return (
                <div
                  key={idx}
                  ref={(el) => {
                    stepsRef.current[idx] = el
                  }}
                  className="relative flex items-start gap-4 md:gap-6 group"
                >
                  {/* Timeline node/dot */}
                  <div
                    className={cn(
                      "absolute left-[-20px] md:left-[-28px] top-1.5 w-[14px] h-[14px] rounded-full bg-background border-2 transition-colors duration-300 z-10 flex items-center justify-center",
                      isPassed ? "border-[#e05a24]" : "border-border-strong"
                    )}
                  >
                    <div
                      className={cn(
                        "w-1.5 h-1.5 rounded-full transition-colors duration-300",
                        isActive
                          ? "bg-[#ff8b5c]"
                          : isPassed
                            ? "bg-[#e05a24]"
                            : "bg-foreground-muted"
                      )}
                    />
                  </div>

                  {/* Step contents */}
                  <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-start pl-2 md:pl-6 w-full">
                    {/* Step number badge */}
                    <span
                      className={cn(
                        "font-anton text-xl sm:text-2xl md:text-3xl tracking-wide font-black mt-[-2px] md:mt-[-4px] transition-colors duration-300",
                        isActive ? "text-[#ff8b5c]" : "text-foreground-subtle"
                      )}
                    >
                      {formatStep(idx)}
                    </span>

                    {/* Step text */}
                    <div className="flex flex-col items-start max-w-xl">
                      <h3
                        className={cn(
                          "font-display font-black text-lg sm:text-xl uppercase tracking-wider mb-1.5 md:mb-2 transition-colors duration-300",
                          isActive ? "text-foreground" : "text-foreground/75"
                        )}
                      >
                        {step.title}
                      </h3>
                      <p className="text-foreground-secondary font-sans text-xs sm:text-sm font-medium leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right column: Sticky container containing the massive glassy grainy step number */}
        <div className="hidden lg:flex lg:col-span-5 justify-center items-center sticky top-[28%] h-[360px] pointer-events-none select-none">
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeStep}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 0.92, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="relative z-10 inline-block px-8 py-2 font-anton text-[22vw] leading-none tracking-tighter bg-clip-text text-transparent drop-shadow-[0_14px_36px_rgba(171,50,0,0.38)]"
                style={{
                  backgroundImage: `${NUMBER_GRAIN_URI}, ${EMBER_GRADIENT}`,
                  backgroundSize: "140px 140px, 100% 100%",
                  backgroundBlendMode: "overlay, normal",
                }}
              >
                {activeLabel}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
