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
      className="relative z-10 flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-36 pb-36 sm:px-8 md:px-16 md:pt-32 md:pb-44 lg:px-24"
    >
      {/* Interactive craft shapes */}
      <HeroShapes heroRef={heroRef} clickPulse={clickPulse} />

      {/* Server-rendered hero content passed as children */}
      {children}
    </section>
  )
}
