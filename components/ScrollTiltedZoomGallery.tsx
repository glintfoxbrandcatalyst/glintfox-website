"use client"

import React, { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const IMAGES = [
  { id: 1, src: "/images/strategy.png", alt: "Strategy & Identity" },
  { id: 2, src: "/images/nova.png", alt: "Nova Editorial" }, // Target Zoom Image
  { id: 3, src: "/images/connectivity.png", alt: "Connectivity Platform" },
  { id: 4, src: "/images/vertex.png", alt: "Vertex Framework" },
  { id: 5, src: "/images/seo.png", alt: "SEO Engineering" },
]

export default function ScrollTiltedZoomGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  
  // Cards in the track
  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null) // Zoom Card
  const card3Ref = useRef<HTMLDivElement>(null)
  const card4Ref = useRef<HTMLDivElement>(null)
  const card5Ref = useRef<HTMLDivElement>(null)

  // Content panels
  const panel1Ref = useRef<HTMLDivElement>(null)
  const panel2Ref = useRef<HTMLDivElement>(null)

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
      // 1. Master timeline pinned to containerRef
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", // pinned scroll depth (stages spread over 400vh)
          scrub: 1,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        }
      })

      // STAGE 1: Horizontal scroll of the tilted track (0% to 25% of scroll)
      // Moving the track to bring Card 2 (Zoom Card) to the absolute center of the viewport.
      const initialOffset = isMobile ? 80 : 250 // initial offset shift
      const scrollShift = isMobile ? -80 : -250 // translate to center Card 2
      
      tl.to(trackRef.current, {
        x: scrollShift,
        duration: 1,
        ease: "none"
      }, 0)

      // Fade out header and hint early
      tl.to(headerRef.current, {
        opacity: 0,
        y: -50,
        duration: 0.4,
        ease: "power1.out"
      }, 0)
      tl.to(hintRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power1.out"
      }, 0)

      // STAGE 2: Zoom Phase (25% to 55% of scroll)
      // Straighten track rotation and skew to 0.
      tl.to(trackRef.current, {
        rotate: 0,
        skewX: 0,
        scale: 1,
        duration: 1,
        ease: "power2.inOut"
      }, 1)

      // Disperse and fade out other cards
      tl.to(card1Ref.current, {
        x: isMobile ? -250 : -600,
        opacity: 0,
        scale: 0.8,
        rotate: -15,
        duration: 1,
        ease: "power2.inOut"
      }, 1)

      tl.to([card3Ref.current, card4Ref.current, card5Ref.current], {
        x: isMobile ? 250 : 600,
        opacity: 0,
        scale: 0.8,
        rotate: 15,
        stagger: 0.1,
        duration: 1,
        ease: "power2.inOut"
      }, 1)

      // Expand Card 2 (Zoom Card) to fill full screen
      tl.to(card2Ref.current, {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        x: 0, // ensure centered
        y: 0,
        rotate: 0,
        duration: 1,
        ease: "power2.inOut"
      }, 1)

      // STAGE 3: Horizontal Scroll to Panel 1 (55% to 80% of scroll)
      // Slide Zoom Card to the left half, and slide in Panel 1 from the right.
      tl.to(card2Ref.current, {
        width: isMobile ? "100vw" : "50vw",
        x: isMobile ? 0 : "-25vw", // shifts center to the left 25% of screen width
        y: isMobile ? "-25vh" : 0, // on mobile, slide up slightly to make room
        height: isMobile ? "50vh" : "100vh",
        duration: 1,
        ease: "power2.inOut"
      }, 2)

      tl.to(panel1Ref.current, {
        x: isMobile ? 0 : "-50vw", // slides in to cover the right 50%
        y: isMobile ? "-50vh" : 0, // slides up on mobile
        duration: 1,
        ease: "power2.inOut"
      }, 2)

      // STAGE 4: Horizontal Scroll to Panel 2 (80% to 100% of scroll)
      // Slide Zoom Card and Panel 1 off/left, slide Panel 2 in to full/half view.
      tl.to(card2Ref.current, {
        x: isMobile ? 0 : "-75vw", // slides completely out of screen on left (or further left)
        y: isMobile ? "-75vh" : 0,
        opacity: isMobile ? 0 : 0.2, // keep slight opacity on desktop or fade out
        duration: 1,
        ease: "power2.inOut"
      }, 3)

      tl.to(panel1Ref.current, {
        x: isMobile ? 0 : "-100vw", // slides to the left half of the screen
        y: isMobile ? "-100vh" : 0,
        duration: 1,
        ease: "power2.inOut"
      }, 3)

      tl.to(panel2Ref.current, {
        x: isMobile ? 0 : "-100vw", // slides in from right to cover the screen/right half
        y: isMobile ? "-100vh" : 0,
        duration: 1,
        ease: "power2.inOut"
      }, 3)

    }, containerRef)

    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [isMounted, isMobile])

  // SSR Fallback (Simple elegant representation before client-side hydration)
  if (!isMounted) {
    return (
      <section className="relative w-full py-32 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0A0A0A] mb-12 text-center">
          How Ideas Take Shape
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

  // Ref mapping helper
  const getCardRef = (index: number) => {
    switch (index) {
      case 0: return card1Ref
      case 1: return card2Ref // Zoom Card
      case 2: return card3Ref
      case 3: return card4Ref
      case 4: return card5Ref
      default: return card1Ref
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-[#FAF9F6] overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Title Header (Fades out early) */}
      <div
        ref={headerRef}
        className="absolute top-20 md:top-28 text-center z-40 px-6 max-w-none pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase mb-3 block">
          Creative Process
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-none tracking-tight">
          How Ideas <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #0A0A0A" }}>Take Shape</span>
        </h2>
      </div>

      {/* Main Track containing tilted images */}
      <div
        ref={trackRef}
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        style={{
          transformStyle: "preserve-3d",
          transform: isMobile 
            ? "rotate(-4deg) skewX(-3deg) scale(1.05)" 
            : "rotate(-6deg) skewX(-5deg) scale(1.1)",
          willChange: "transform",
        }}
      >
        {IMAGES.map((img, idx) => {
          const isZoomCard = idx === 1 // Card 2 is the zoom target
          
          // Initial positions to layout cards in a row
          // Zoom card is at center (x: 0). Card 1 is left. Cards 3, 4, 5 are right.
          let initialX = 0
          if (!isMobile) {
            initialX = (idx - 1) * 380 + 250 // Card 2 at center, Card 1 at -130px, Card 3 at 630px...
          } else {
            initialX = (idx - 1) * 180 + 80 // mobile layout
          }

          return (
            <div
              key={img.id}
              ref={getCardRef(idx)}
              className={`absolute overflow-hidden z-20 pointer-events-auto ${
                isZoomCard 
                  ? "w-[160px] h-[240px] md:w-[320px] md:h-[480px] rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.25)]" 
                  : "w-[120px] h-[180px] md:w-[240px] md:h-[360px] rounded-2xl shadow-lg border border-[#0A0A0A]/5 opacity-90"
              }`}
              style={{
                x: initialX,
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                willChange: "transform, width, height, opacity, border-radius",
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={isZoomCard}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* STAGE 3 PANEL: Slide-in details panel (Right half on desktop, bottom half on mobile) */}
      <div
        ref={panel1Ref}
        className="absolute w-full h-full md:w-[50vw] md:h-screen bg-white flex flex-col justify-center px-8 sm:px-16 md:px-24 py-12 z-30"
        style={{
          left: isMobile ? "0" : "100vw",
          top: isMobile ? "100vh" : "0",
          willChange: "transform",
        }}
      >
        <div className="max-w-xl">
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#6366F1] uppercase mb-4 block">
            Phase 01 / Vision & Form
          </span>
          <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#0A0A0A] leading-none mb-6">
            Designing <br />
            With Purpose
          </h3>
          <p className="text-[#0A0A0A]/70 font-sans text-sm sm:text-base leading-relaxed mb-8">
            We reject the generic. Every brand experience is built from raw concepts, sculpted with strategic precision, and engineered to leave a permanent impression. We structure layouts that hold attention and trigger deep action.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-[#0A0A0A] tracking-wider uppercase">Scroll to continue</span>
            <div className="w-8 h-[1px] bg-[#0A0A0A]/20"></div>
            <ArrowRight className="w-4 h-4 text-[#6366F1] animate-pulse" />
          </div>
        </div>
      </div>

      {/* STAGE 4 PANEL: Second Slide-in panel (Full screen, highly engaging dark contrast) */}
      <div
        ref={panel2Ref}
        className="absolute w-full h-full md:w-[50vw] md:h-screen bg-[#0A0A0A] text-white flex flex-col justify-center px-8 sm:px-16 md:px-24 py-12 z-35"
        style={{
          left: isMobile ? "0" : "150vw", // sits right next to panel 1
          top: isMobile ? "150vh" : "0",
          willChange: "transform",
        }}
      >
        <div className="max-w-xl">
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#C8FF00] uppercase mb-4 block">
            Phase 02 / Impact & Scale
          </span>
          <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-none mb-6">
            Recoding <br />
            Momentum
          </h3>
          <p className="text-white/70 font-sans text-sm sm:text-base leading-relaxed mb-8">
            Behind every beautiful canvas lies elite conversion engineering. We integrate custom-tailored automated growth pathways and high-performance WebGL frameworks to catapult your brand velocity straight to the top.
          </p>
          <button 
            onClick={() => {
              const el = document.getElementById("our-story")
              if (el) el.scrollIntoView({ behavior: "smooth" })
            }}
            className="px-6 py-3.5 rounded-full bg-[#C8FF00] text-[#0A0A0A] hover:bg-white transition-all duration-300 font-bold text-xs tracking-wider uppercase flex items-center gap-2 group cursor-pointer"
          >
            Our Story
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Initial Scroll Indicator Hint */}
      <div
        ref={hintRef}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-[#0A0A0A]/40 z-40 pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">
          Scroll to explore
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
