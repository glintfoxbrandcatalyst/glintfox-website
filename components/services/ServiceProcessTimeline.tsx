"use client"

import React, { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { GrainHeading, HEADING_GRAIN_URI } from "@/components/ui/GrainHeading"
import { cn } from "@/components/utils"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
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
    if (!window.matchMedia("(min-width: 1024px)").matches) return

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
              className="absolute top-0 left-[18px] w-[2px] rounded-full origin-top h-full scale-y-100 lg:scale-y-0"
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
              0{activeStep + 1}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
