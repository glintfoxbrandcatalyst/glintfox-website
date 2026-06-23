"use client"

import React, { useEffect, useState, useRef } from "react"
import { useInView } from "framer-motion"

interface CounterProps {
  value: number
  suffix?: string
  duration?: number // duration in ms
}

function Counter({ value, suffix = "", duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const end = value
    const totalFrames = 50
    const increment = end / totalFrames
    const frameDuration = duration / totalFrames

    let frame = 0
    const timer = setInterval(() => {
      frame++
      start += increment
      if (frame >= totalFrames) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.ceil(start))
      }
    }, frameDuration)

    return () => clearInterval(timer)
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function StatCounter() {
  return (
    <section className="relative w-full py-20 md:py-28 bg-[#0a0a0a] text-white border-t border-neutral-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Grid layout with dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4 items-center justify-center text-center">
          {/* Stat 1: 50+ Brands Filmed */}
          <div className="flex flex-col items-center py-6 md:py-4 md:px-8">
            <div className="font-anton text-6xl md:text-7xl font-black text-[#E38900] tracking-tight leading-none">
              <Counter value={50} suffix="+" />
            </div>
            <p className="mt-4 text-[10px] md:text-xs font-bold text-neutral-450 uppercase tracking-widest">
              Brands Filmed
            </p>
          </div>

          {/* Divider on Mobile (y), Desktop (x) */}
          <div className="hidden md:block h-16 w-[1px] bg-neutral-900 mx-auto" />

          {/* Stat 2: 3-Day Turnaround */}
          <div className="flex flex-col items-center py-6 md:py-4 md:px-8 border-t border-b border-neutral-900/60 md:border-0">
            <div className="font-anton text-6xl md:text-7xl font-black text-[#E38900] tracking-tight leading-none">
              <Counter value={3} suffix="-Day" />
            </div>
            <p className="mt-4 text-[10px] md:text-xs font-bold text-neutral-450 uppercase tracking-widest">
              Turnaround
            </p>
          </div>

          {/* Divider on Mobile (y), Desktop (x) */}
          <div className="hidden md:block h-16 w-[1px] bg-neutral-900 mx-auto" />

          {/* Stat 3: 4K / 6K Delivery */}
          <div className="flex flex-col items-center py-6 md:py-4 md:px-8">
            <div className="font-anton text-6xl md:text-7xl font-black text-[#CD0140] tracking-tight leading-none flex items-center justify-center gap-1.5">
              <Counter value={4} suffix="K" />
              <span className="text-neutral-700 font-sans font-light text-5xl md:text-6xl">/</span>
              <Counter value={6} suffix="K" />
            </div>
            <p className="mt-4 text-[10px] md:text-xs font-bold text-neutral-450 uppercase tracking-widest">
              Delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
