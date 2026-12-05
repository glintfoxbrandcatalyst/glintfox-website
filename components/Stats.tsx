"use client"
import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
gsap.registerPlugin(ScrollTrigger)
const STATS = [
  { target: 200, prefix: "", suffix: "+", label: "Clients Partnered" },
  { target: 5, prefix: "", suffix: "x", label: "Average ROAS Generated" },
  { target: 8, prefix: "", suffix: "+", label: "Years Marketing Mastery" },
  { target: 98, prefix: "", suffix: "%", label: "Client Retention Rate" },
]
function StatItem({ target, prefix, suffix, label }: { target: number; prefix: string; suffix: string; label: string }) {
  const numberRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = numberRef.current
    if (!node) return
    const counter = { val: 0 }

    const trigger = gsap.to(counter, {
      val: target,
      duration: 2.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: node,
        start: "top 92%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        node.innerText = String(Math.floor(counter.val))
      },
    })
    return () => {
      trigger.kill()
    }
  }, [target])
  return (
    <div className="flex flex-col items-center md:items-start text-center md:text-left py-6 md:py-0">
      <div className="flex items-baseline justify-center md:justify-start font-display text-5xl sm:text-6xl md:text-7xl font-black text-[#E38900] tracking-tight">
        <span>{prefix}</span>
        <span ref={numberRef}>0</span>
        <span className="text-[#E38900]">{suffix}</span>
      </div>
      <p className="mt-3 text-sm md:text-base font-bold text-[#FAF9F6]/75 uppercase tracking-widest max-w-[180px]">
        {label}
      </p>
    </div>
  )
}
export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null)
  return (
    <section
      ref={containerRef}
      className="relative w-full mb-10 bg-background-elevated text-foreground border-y border-border py-16 pb-10 md:py-24 overflow-hidden px-6 md:px-12"
    >
      {/* Decorative vector grid overlay */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FAF9F6" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-12">
        {/* Left callout */}
        <div className="max-w-md">
          <Badge variant="dark" className="mb-4">
            Performance Metrics
          </Badge>
          <h3 className="text-3xl md:text-4xl font-black uppercase leading-tight tracking-tight text-[#FAF9F6]">
            Numbers that validate our approach.
          </h3>
        </div>
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 flex-grow">
          {STATS.map((stat, idx) => (
            <StatItem
              key={idx}
              target={stat.target}
              prefix={stat.prefix}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
