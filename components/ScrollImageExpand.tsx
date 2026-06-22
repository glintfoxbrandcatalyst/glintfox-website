"use client"

import React, { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ScrollImageExpand() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  
  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null)
  const card3Ref = useRef<HTMLDivElement>(null)
  const centerCardRef = useRef<HTMLDivElement>(null)
  const card5Ref = useRef<HTMLDivElement>(null)
  const card6Ref = useRef<HTMLDivElement>(null)
  const card7Ref = useRef<HTMLDivElement>(null)
  
  const hintRef = useRef<HTMLDivElement>(null)

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const mm = gsap.matchMedia()

    mm.add({
      isMobile: "(max-width: 767px)",
      isDesktop: "(min-width: 768px)"
    }, (context) => {
      const { isMobile } = context.conditions as { isMobile: boolean }

      // 1. Create scrub-based timeline pinned to containerRef
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=280%", // pinned scroll distance
          scrub: 1,      // smooth scrubbing
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        }
      })

      // Timeline Animations starting simultaneously (offset 0)
      
      // Header fades out very early to prevent overlapping the zooming center image
      tl.to(headerRef.current, {
        opacity: 0,
        y: -90,
        duration: 0.15,
        ease: "power1.out",
      }, 0)

      // Card 1
      tl.to(card1Ref.current, {
        x: isMobile ? -150 : -450,
        opacity: 0,
        scale: 0.85,
        ease: "none",
      }, 0)

      // Card 2
      tl.to(card2Ref.current, {
        x: isMobile ? -120 : -350,
        opacity: 0,
        scale: 0.85,
        ease: "none",
      }, 0)

      // Card 3
      tl.to(card3Ref.current, {
        x: isMobile ? -90 : -250,
        opacity: 0,
        scale: 0.9,
        ease: "none",
      }, 0)

      // Card 5
      tl.to(card5Ref.current, {
        x: isMobile ? 90 : 250,
        opacity: 0,
        scale: 0.9,
        ease: "none",
      }, 0)

      // Card 6
      tl.to(card6Ref.current, {
        x: isMobile ? 120 : 350,
        opacity: 0,
        scale: 0.85,
        ease: "none",
      }, 0)

      // Card 7
      tl.to(card7Ref.current, {
        x: isMobile ? 150 : 450,
        opacity: 0,
        scale: 0.85,
        ease: "none",
      }, 0)

      // Center Card (Card 4) expands to fill screen width and height, and border-radius goes to 0
      tl.to(centerCardRef.current, {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        ease: "none",
      }, 0)

      // Section container background fades from off-white to solid dark
      tl.to(containerRef.current, {
        backgroundColor: "#0A0A0A",
        ease: "none",
      }, 0)

      // Scroll hint fades out early
      tl.to(hintRef.current, {
        opacity: 0,
        ease: "none",
      }, 0)

    }, containerRef)

    // Force ScrollTrigger to calculate positions immediately on mount
    ScrollTrigger.refresh()

    return () => mm.revert()
  }, [isMounted])

  // SSR Fallback (Simple static centered layout for server rendering)
  if (!isMounted) {
    return (
      <section className="relative w-full py-32 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0A0A0A] mb-12 text-center">
          Recode Your Digital Presence
        </h2>
        <div className="w-[320px] h-[480px] rounded-3xl overflow-hidden relative">
          <Image
            src="/images/card4_earth.png"
            alt="Earth Space View"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-[#FAF9F6] overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Section Heading Header (Fades out early) */}
      <div
        ref={headerRef}
        className="absolute top-24 md:top-32 text-center z-40 px-6 max-w-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase mb-3 block">
          Brand Evolution
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-none tracking-tight md:whitespace-nowrap">
          Recode Your <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #0A0A0A" }}>Digital Presence</span>
        </h2>
      </div>

      {/* Gallery Stage */}
      <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
        
        {/* CARD 1 (Outermost Left) */}
        <div
          ref={card1Ref}
          className="absolute shrink-0 w-[50px] h-[75px] md:w-[120px] md:h-[180px] left-[calc(50%-315px)] md:left-[calc(50%-720px)] top-1/2 -translate-y-1/2 -translate-x-1/2 z-0"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/card1_monolith.png"
              alt="Monolith Card"
              fill
              sizes="(max-width: 768px) 50px, 120px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* CARD 2 (Outer Left) */}
        <div
          ref={card2Ref}
          className="absolute shrink-0 w-[75px] h-[112px] md:w-[180px] md:h-[270px] left-[calc(50%-240px)] md:left-[calc(50%-550px)] top-1/2 -translate-y-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/card2_neon_bust.png"
              alt="Neon Bust Card"
              fill
              sizes="(max-width: 768px) 75px, 180px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* CARD 3 (Inner Left) */}
        <div
          ref={card3Ref}
          className="absolute shrink-0 w-[105px] h-[158px] md:w-[250px] md:h-[375px] left-[calc(50%-135px)] md:left-[calc(50%-310px)] top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/card3_astronaut.png"
              alt="Astronaut Card"
              fill
              sizes="(max-width: 768px) 105px, 250px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* CENTER CARD (CARD 4 - EXPANDS TO FULL SCREEN) */}
        {/* Placeholder to keep layout stable */}
        <div className="w-[140px] h-[210px] md:w-[320px] md:h-[480px] shrink-0 pointer-events-none" />

        <div
          ref={centerCardRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.25)] z-30 w-[140px] h-[210px] md:w-[320px] md:h-[480px] rounded-3xl"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative w-full h-full pointer-events-auto"
          >
            <Image
              src="/images/card4_earth.png"
              alt="Earth Space Card"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </motion.div>
        </div>

        {/* CARD 5 (Inner Right) */}
        <div
          ref={card5Ref}
          className="absolute shrink-0 w-[105px] h-[158px] md:w-[250px] md:h-[375px] left-[calc(50%+135px)] md:left-[calc(50%+310px)] top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/card5_mars.png"
              alt="Mars Card"
              fill
              sizes="(max-width: 768px) 105px, 250px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* CARD 6 (Outer Right) */}
        <div
          ref={card6Ref}
          className="absolute shrink-0 w-[75px] h-[112px] md:w-[180px] md:h-[270px] left-[calc(50%+240px)] md:left-[calc(50%+550px)] top-1/2 -translate-y-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/card6_crystal.png"
              alt="Crystal Card"
              fill
              sizes="(max-width: 768px) 75px, 180px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* CARD 7 (Outermost Right) */}
        <div
          ref={card7Ref}
          className="absolute shrink-0 w-[50px] h-[75px] md:w-[120px] md:h-[180px] left-[calc(50%+315px)] md:left-[calc(50%+720px)] top-1/2 -translate-y-1/2 -translate-x-1/2 z-0"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/card7_visor.png"
              alt="Visor Card"
              fill
              sizes="(max-width: 768px) 50px, 120px"
              className="object-cover"
            />
          </motion.div>
        </div>

      </div>

      {/* Scroll Indicator Hint at bottom (Fades out as user scrolls) */}
      <div
        ref={hintRef}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-[#0A0A0A]/40 z-20 pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">
          Scroll to expand
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#0A0A0A]/60" />
        </motion.div>
      </div>
    </div>
  )
}
