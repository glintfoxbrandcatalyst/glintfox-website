"use client"

import React, { useCallback, useRef, useState } from "react"
import { HeroShapes } from "./HeroShapes"

export type HeroMode = "finished" | "wireframe"

interface HeroInteractiveShellProps {
  children: React.ReactNode
}

export function HeroInteractiveShell({ children }: HeroInteractiveShellProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const [mode, setMode] = useState<HeroMode>("finished")
  const [clickPulse, setClickPulse] = useState(0)

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "finished" ? "wireframe" : "finished"))
  }, [])

  const handleHeroPointerDown = useCallback(() => {
    setClickPulse((n) => n + 1)
  }, [])

  return (
    <section
      ref={heroRef}
      aria-labelledby="web-mobile-hero-heading"
      data-hero-mode={mode}
      onPointerDown={handleHeroPointerDown}
      className="group/hero relative z-10 flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-36 pb-36 sm:px-8 md:px-16 md:pt-32 md:pb-44 lg:px-24"
    >
      {/* Subtle architectural wireframe guide lines — visible only in wireframe mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 inset-y-20 z-0 opacity-0 transition-opacity duration-300 group-data-[hero-mode=wireframe]/hero:opacity-100 md:inset-x-20"
      >
        <div className="h-full w-full rounded-2xl border border-dashed border-[var(--wm-blue)]/25" />
      </div>

      {/* Interactive craft shapes */}
      <HeroShapes
        heroRef={heroRef}
        mode={mode}
        onToggleMode={toggleMode}
        clickPulse={clickPulse}
      />

      {/* Server-rendered hero content passed as children */}
      {children}
    </section>
  )
}
