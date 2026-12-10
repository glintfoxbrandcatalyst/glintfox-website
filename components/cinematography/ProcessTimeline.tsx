"use client"

import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import cinematographyContent from "@/content/services/cinematography.json"

gsap.registerPlugin(ScrollTrigger)

const NUMBER_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const PROCESS = cinematographyContent.sections.processTimeline
const STEPS = PROCESS.steps.map((s) => ({ title: s.title, desc: s.description }))

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineProgressRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    // Skip GSAP scroll-scrubbing on mobile/tablet so all steps render immediately
    if (!window.matchMedia("(min-width: 1024px)").matches) return

    const progressLine = lineProgressRef.current
    const stepEls = stepsRef.current.filter((el): el is HTMLDivElement => el !== null)

    if (!container || !progressLine || stepEls.length === 0) return

    // Create a GSAP Context to manage ScrollTriggers and cleanup easily
    const ctx = gsap.context(() => {
      // 1. Draw the timeline connector line progressive fill
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 35%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      )

      // 2. Animate step items individually on entrance
      stepEls.forEach((stepEl) => {
        const dot = stepEl.querySelector(".timeline-dot")
        const content = stepEl.querySelector(".timeline-content")
        const number = stepEl.querySelector(".timeline-number")

        if (dot && content && number) {
          gsap.fromTo(
            [dot, number, content],
            {
              opacity: 0,
              x: (index, el) => {
                if (el === content) return -40
                if (el === number) return -20
                return 0
              },
              scale: (index, el) => (el === dot ? 0.3 : 1),
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.8,
              ease: "power2.out",
              stagger: 0.15,
              scrollTrigger: {
                trigger: stepEl,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          )
        }
      })

      // 3. Track active step cleanly in both scroll directions without tween races
      stepEls.forEach((stepEl, idx) => {
        ScrollTrigger.create({
          trigger: stepEl,
          start: "top 55%",
          end: "bottom 35%",
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        })
      })

      // Refresh ScrollTrigger to ensure all dimensions are correctly calculated
      ScrollTrigger.refresh()
    }, container)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="process-timeline"
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 md:py-36 bg-background text-foreground px-4 sm:px-6 md:px-12 overflow-hidden"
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-foreground tracking-tight leading-none font-anton mb-10 md:mb-16">
            {PROCESS.heading}
          </h2>

          {/* Timeline Wrapper */}
          <div className="relative w-full pl-8 md:pl-10 flex flex-col gap-10 sm:gap-14 md:gap-24">
            {/* Background static line */}
            <div className="absolute top-0 bottom-0 left-[18px] w-[2px] bg-border rounded-full" />

            {/* GSAP Progressive filled line (full height immediately on mobile) */}
            <div
              ref={lineProgressRef}
              className="absolute top-0 left-[18px] w-[2px] bg-gradient-to-b from-[#AB3200] via-[#e05a24] to-[#AB3200] rounded-full origin-top h-full scale-y-100 lg:scale-y-0"
            />

            {/* Steps list */}
            {STEPS.map((step, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  stepsRef.current[idx] = el
                }}
                className="relative flex items-start gap-4 md:gap-6 group"
              >
                {/* Timeline node/dot */}
                <div className="timeline-dot absolute left-[-20px] md:left-[-28px] top-1.5 w-[14px] h-[14px] rounded-full bg-background border-2 border-[#e05a24]/70 lg:border-border-strong group-hover:border-[#e05a24] transition-colors duration-300 z-10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#e05a24] lg:bg-foreground-muted group-hover:bg-[#e05a24] transition-colors duration-300" />
                </div>

                {/* Step contents */}
                <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-start pl-2 md:pl-6 w-full">
                  {/* Step number badge */}
                  <span className="timeline-number font-anton text-xl sm:text-2xl md:text-3xl text-foreground-subtle tracking-wide font-black mt-[-2px] md:mt-[-4px]">
                    0{idx + 1}
                  </span>

                  {/* Step text */}
                  <div className="timeline-content flex flex-col items-start max-w-xl">
                    <h3 className="font-display font-black text-lg sm:text-xl uppercase tracking-wider text-foreground mb-1.5 md:mb-2 group-hover:text-[#e05a24] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-foreground-secondary font-sans text-xs sm:text-sm font-medium leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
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
                  backgroundImage: `${NUMBER_GRAIN_URI}, linear-gradient(145deg, rgba(255,255,255,0.72) 0%, rgba(255,152,102,0.58) 38%, rgba(171,50,0,0.82) 72%, rgba(255,255,255,0.16) 100%)`,
                  backgroundSize: "140px 140px, 100% 100%",
                  backgroundBlendMode: "overlay, normal",
                }}
              >
                0{activeStep + 1}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
