"use client"

import React, { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ScrollImageExpand() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  
  const leftOuterRef = useRef<HTMLDivElement>(null)
  const leftInnerRef = useRef<HTMLDivElement>(null)
  const centerCardRef = useRef<HTMLDivElement>(null)
  const rightInnerRef = useRef<HTMLDivElement>(null)
  const rightOuterRef = useRef<HTMLDivElement>(null)
  
  const hintRef = useRef<HTMLDivElement>(null)

  const [isMobile, setIsMobile] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    setIsMobile(window.innerWidth < 768)
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const ctx = gsap.context(() => {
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
          markers: true, // Show visual debugging indicators for scroll hit points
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

      // Left Outer Card translates away, rotates, fades and scales down
      tl.to(leftOuterRef.current, {
        x: isMobile ? -260 : -680,
        opacity: 0,
        scale: 0.85,
        rotate: -15,
        ease: "none",
      }, 0)

      // Left Inner Card
      tl.to(leftInnerRef.current, {
        x: isMobile ? -160 : -380,
        opacity: 0,
        scale: 0.9,
        rotate: -8,
        ease: "none",
      }, 0)

      // Right Inner Card
      tl.to(rightInnerRef.current, {
        x: isMobile ? 160 : 380,
        opacity: 0,
        scale: 0.9,
        rotate: 8,
        ease: "none",
      }, 0)

      // Right Outer Card
      tl.to(rightOuterRef.current, {
        x: isMobile ? 260 : 680,
        opacity: 0,
        scale: 0.85,
        rotate: 15,
        ease: "none",
      }, 0)

      // Center Card expands to fill screen width and height, and border-radius goes to 0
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

    return () => ctx.revert()
  }, [isMounted, isMobile])

  // SSR Fallback (Simple static centered layout for server rendering)
  if (!isMounted) {
    return (
      <section className="relative w-full py-32 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0A0A0A] mb-12 text-center">
          Catalyzing Growth
        </h2>
        <div className="w-[320px] h-[480px] rounded-3xl overflow-hidden relative">
          <Image
            src="/images/nova.png"
            alt="Nova Editorial"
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
        
        {/* LEFT OUTER CARD */}
        <div
          ref={leftOuterRef}
          className="absolute shrink-0 w-[100px] h-[150px] md:w-[180px] md:h-[270px] left-[calc(50%-170px)] md:left-[calc(50%-420px)]"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/strategy.png"
              alt="Strategy Card"
              fill
              sizes="(max-width: 768px) 100px, 180px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* LEFT INNER CARD */}
        <div
          ref={leftInnerRef}
          className="absolute shrink-0 w-[120px] h-[180px] md:w-[230px] md:h-[340px] left-[calc(50%-110px)] md:left-[calc(50%-270px)] z-10"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/vertex.png"
              alt="Vertex Card"
              fill
              sizes="(max-width: 768px) 120px, 230px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* CENTER CARD (EXPANDS TO FULL SCREEN) */}
        {/* Placeholder to keep layout stable */}
        <div className="w-[160px] h-[240px] md:w-[320px] md:h-[480px] shrink-0 pointer-events-none" />

        <div
          ref={centerCardRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.25)] z-30 w-[160px] h-[240px] md:w-[320px] md:h-[480px] rounded-3xl"
        >
          {/* The Image inside Hover Motion container */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative w-full h-full pointer-events-auto"
          >
            <Image
              src="/images/nova.png"
              alt="Nova Editorial"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />

            {/* Tint overlay that darkens during scroll */}
            {/* <motion.div
              style={{ opacity: overlayOpacity }}
              className="absolute inset-0 bg-black z-10"
            /> */}

            {/* Immersive Text & CTA Content inside Center Card */}
            {/* <motion.div
              style={{ opacity: contentOpacity, y: contentY }}
              className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 px-6 max-w-4xl mx-auto text-white pointer-events-auto"
            >
              <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-[10px] md:text-xs font-bold tracking-widest text-[#C8FF00] uppercase mb-6 backdrop-blur-xs">
                Glintfox Engine
              </span>
              
              <h3 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight leading-none text-white mb-6">
                RECODE THE RULES OF <br />
                <span className="text-[#C8FF00]">BRAND MOMENTUM</span>
              </h3>
              
              <p className="text-sm sm:text-base md:text-lg text-white/70 font-sans max-w-2xl leading-relaxed mb-10">
                We integrate elite creative design, conversion engineering, and automated growth structures to position your company at the absolute peak of your market category.
              </p>

              <button
                onClick={() => {
                  const el = document.getElementById("work")
                  if (el) el.scrollIntoView({ behavior: "smooth" })
                }}
                className="px-8 py-4 rounded-full bg-[#C8FF00] text-[#0A0A0A] hover:bg-[#b8eb00] font-bold text-xs md:text-sm tracking-wider uppercase flex items-center gap-2 group transition-all duration-300 hover:scale-105 shadow-[0_10px_30px_rgba(200,255,0,0.2)] active:scale-95 cursor-pointer"
              >
                Explore Showcase
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div> */}
          </motion.div>
        </div>

        {/* RIGHT INNER CARD */}
        <div
          ref={rightInnerRef}
          className="absolute shrink-0 w-[120px] h-[180px] md:w-[230px] md:h-[340px] left-[calc(50%-10px)] md:left-[calc(50%+40px)] z-10"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/seo.png"
              alt="SEO Card"
              fill
              sizes="(max-width: 768px) 120px, 230px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* RIGHT OUTER CARD */}
        <div
          ref={rightOuterRef}
          className="absolute shrink-0 w-[100px] h-[150px] md:w-[180px] md:h-[270px] left-[calc(50%+70px)] md:left-[calc(50%+240px)]"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-auto"
          >
            <Image
              src="/images/ads.png"
              alt="Ads Card"
              fill
              sizes="(max-width: 768px) 100px, 180px"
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
