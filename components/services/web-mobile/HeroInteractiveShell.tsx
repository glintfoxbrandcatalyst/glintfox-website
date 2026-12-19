"use client"

import React, { useCallback, useRef, useState } from "react"
import { HeroShapes } from "./HeroShapes"

interface HeroInteractiveShellProps {
  children: React.ReactNode
}

export function HeroInteractiveShell({ children }: HeroInteractiveShellProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const [clickPulse, setClickPulse] = useState(0)

  const handleHeroPointerDown = useCallback(() => {
    setClickPulse((n) => n + 1)
  }, [])

  return (
    <section
      ref={heroRef}
      aria-labelledby="web-mobile-hero-heading"
      onPointerDown={handleHeroPointerDown}
      className="relative z-10 flex items-center justify-center overflow-hidden px-5 pt-24 pb-12 sm:px-8 md:min-h-[88svh] md:px-16 md:pt-28 md:pb-20 lg:px-24"
    >
      {/* Interactive craft shapes */}
      <HeroShapes heroRef={heroRef} clickPulse={clickPulse} />

      {/* Server-rendered hero content passed as children */}
      {children}
    </section>
  )
}
