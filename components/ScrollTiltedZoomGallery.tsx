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
  { id: 1, src: "/images/glintfox_timeline_1.png", alt: "Strategy & Identity Brainstorming" },
  { id: 3, src: "/images/glintfox_timeline_2.png", alt: "Data Driven Analytics" },
  { id: 4, src: "/images/glintfox_timeline_3.png", alt: "Creative Direction & Brand Identity" },
  { id: 2, src: "/images/glintfox_zoom_main.png", alt: "The GlintFox Catalyst" }, // Target Zoom Image
  { id: 5, src: "/images/glintfox_timeline_1.png", alt: "Team Collaboration" },
  { id: 6, src: "/images/glintfox_timeline_2.png", alt: "Exponential Growth Chart" },
  { id: 7, src: "/images/glintfox_timeline_3.png", alt: "Visual Branding Review" },
]

// Duplicate the array on both sides to build a seamless looping track
const LOOP_IMAGES = [
  ...IMAGES.map((img, i) => ({ ...img, id: `loop1-${img.id}-${i}` })),
  ...IMAGES,
  ...IMAGES.map((img, i) => ({ ...img, id: `loop2-${img.id}-${i}` }))
]

// Dynamically locate the zoom target index within the middle copy
const ZOOM_INDEX = IMAGES.length + IMAGES.findIndex(img => img.src === "/images/glintfox_zoom_main.png")

// Dynamically compute card initial values based on its position relative to the zoom target
const getCardConfig = (idx: number, zoomIndex: number, isMobile: boolean) => {
  const diff = idx - zoomIndex
  const isZoomCard = idx === zoomIndex
  
  // Rotation: 0 (all images parallel to each other and track tilt)
  const rotate = 0
  
  // Y-offset: 0 (keeps all images in a straight row along the track's tilt)
  const yOffset = 0
  
  const scale = 1.0
  const opacity = isZoomCard ? 1.0 : (0.9 - Math.min(Math.abs(diff) * 0.08, 0.4))
  
  return { rotate, yOffset, scale, opacity }
}

const getCardDimensions = (idx: number, isMobile: boolean) => {
  if (isMobile) {
    return {
      w: 110,
      h: 160,
    }
  } else {
    return {
      w: 280,
      h: 330,
    }
  }
}

export default function ScrollTiltedZoomGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  
  // Dynamic card ref array supporting any number of cards
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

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

    const mm = gsap.matchMedia()

    mm.add({
      isMobile: "(max-width: 767px)",
      isDesktop: "(min-width: 768px)"
    }, (context) => {
      const { isMobile } = context.conditions as { isMobile: boolean }

      // Set initial states for all cards dynamically
      LOOP_IMAGES.forEach((_, idx) => {
        const card = cardsRef.current[idx]
        if (!card) return
        const config = getCardConfig(idx, ZOOM_INDEX, isMobile)
        
        let initialX = 0
        if (!isMobile) {
          initialX = (idx - ZOOM_INDEX) * 300 // tighter spacing to reduce the gap
        } else {
          initialX = (idx - ZOOM_INDEX) * 120
        }

        gsap.set(card, {
          x: initialX,
          y: config.yOffset,
          rotate: config.rotate,
          scale: config.scale,
          opacity: config.opacity,
        })
      })

      // Set initial transform of the track to tilt it and offset to the right
      gsap.set(trackRef.current, {
        rotate: isMobile ? -3 : -5,
        scale: 1.05,
        x: isMobile ? 800 : 1000, // offset further to allow more horizontal scroll of loop images
      })

      // 1. Master timeline pinned to containerRef
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500%", // pinned scroll depth (stages spread over 500vh)
          scrub: 1,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        }
      })

      // STAGE 1: Horizontal scroll of the tilted track (0% to 30% of scroll)
      tl.to(trackRef.current, {
        x: 0,
        duration: 1.5,
        ease: "none"
      }, 0)

      // Fade out header and hint early
      tl.to(headerRef.current, {
        opacity: 0,
        y: -50,
        duration: 0.6,
        ease: "power1.out"
      }, 0)
      tl.to(hintRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power1.out"
      }, 0)

      // STAGE 2: Zoom Phase (30% to 55% of scroll)
      tl.to(trackRef.current, {
        x: 0,
        rotate: 0, // Reset track rotation to align perfectly flush with the window
        scale: 1,  // Reset track scale
        duration: 1,
        ease: "power2.inOut"
      }, 1.5)

      // Fade out other cards in place dynamically
      LOOP_IMAGES.forEach((_, idx) => {
        if (idx === ZOOM_INDEX) return
        const card = cardsRef.current[idx]
        if (!card) return
        
        tl.to(card, {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut"
        }, 1.5)
      })

      // Expand Zoom Card to fill full screen using width/height & margins
      const zoomCard = cardsRef.current[ZOOM_INDEX]
      if (zoomCard) {
        tl.to(zoomCard, {
          width: "100vw",
          height: "100vh",
          marginLeft: "-50vw",
          marginTop: "-50vh",
          borderRadius: 0,
          x: 0,
          y: 0,
          rotate: 0, // Parent rotation is now 0, so no need to counteract
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "power2.inOut"
        }, 1.5)
      }

      // STAGE 3: Horizontal Scroll to Panel 1 (55% to 80% of scroll)
      if (zoomCard) {
        tl.to(zoomCard, {
          width: isMobile ? "100vw" : "50vw",
          marginLeft: isMobile ? "-50vw" : "-50vw",
          x: isMobile ? 0 : "-25vw", // shifts center to the left 25% of screen width
          y: isMobile ? "-25vh" : 0, // on mobile, slide up slightly to make room
          height: isMobile ? "50vh" : "100vh",
          marginTop: isMobile ? "-25vh" : "-50vh",
          duration: 1,
          ease: "power2.inOut"
        }, 2.5)
      }

      tl.to(panel1Ref.current, {
        x: isMobile ? 0 : "-50vw", // slides in to cover the right 50%
        y: isMobile ? "-50vh" : 0, // slides up on mobile
        duration: 1,
        ease: "power2.inOut"
      }, 2.5)

      // STAGE 4: Horizontal Scroll to Panel 2 (80% to 100% of scroll)
      if (zoomCard) {
        tl.to(zoomCard, {
          x: isMobile ? 0 : "-75vw", // slides completely out of screen on left
          y: isMobile ? "-75vh" : 0,
          opacity: isMobile ? 0 : 1,
          duration: 1,
          ease: "power2.inOut"
        }, 3.5)
      }

      tl.to(panel1Ref.current, {
        x: isMobile ? 0 : "-100vw", // slides to the left half of the screen
        y: isMobile ? "-100vh" : 0,
        duration: 1,
        ease: "power2.inOut"
      }, 3.5)

      tl.to(panel2Ref.current, {
        x: isMobile ? 0 : "-100vw", // slides in from right to cover the screen/right half
        y: isMobile ? "-100vh" : 0,
        duration: 1,
        ease: "power2.inOut"
      }, 3.5)

    }, containerRef)

    ScrollTrigger.refresh()

    return () => mm.revert()
  }, [isMounted])

  // SSR Fallback (Simple elegant representation before client-side hydration)
  if (!isMounted) {
    return (
      <section className="relative w-full py-32 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0A0A0A] mb-12 text-center">
          How Ideas Take Shape
        </h2>
        <div className="w-[320px] h-[480px] rounded-none overflow-hidden relative">
          <Image
            src="/images/glintfox_zoom_main.png"
            alt="GlintFox Catalyst"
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
      {/* Title Header (Fades out early) */}
      <div
        ref={headerRef}
        className="absolute top-20 md:top-28 text-center z-40 px-6 max-w-none pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#00BAF5] uppercase mb-3 block">
          Our Journey
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-none tracking-tight">
          The GlintFox <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #0A0A0A" }}>Catalyst</span>
        </h2>
      </div>

      {/* Main Track containing tilted images */}
      <div
        ref={trackRef}
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {LOOP_IMAGES.map((img, idx) => {
          const dim = getCardDimensions(idx, isMobile)
          const isZoomCard = idx === ZOOM_INDEX
          
          return (
            <div
              key={img.id}
              ref={(el) => { cardsRef.current[idx] = el }}
              className={`absolute overflow-hidden pointer-events-auto transition-shadow duration-300 ${
                isZoomCard 
                  ? "rounded-none shadow-[0_25px_60px_rgba(0,0,0,0.25)] z-30" 
                  : "rounded-none shadow-lg border border-[#0A0A0A]/5 opacity-90 z-20"
              }`}
              style={{
                width: dim.w,
                height: dim.h,
                marginLeft: -dim.w / 2,
                marginTop: -dim.h / 2,
                left: "50%",
                top: "50%",
                willChange: "transform, width, height, opacity, border-radius, margin-left, margin-top",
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
        <div className="max-w-2xl">
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#00BAF5] uppercase mb-4 block">
            Milestone 01 / The Genesis
          </span>
          <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#0A0A0A] leading-none mb-6">
            Forging a <br />
            New Standard
          </h3>
          <p className="text-[#0A0A0A]/80 font-sans text-base sm:text-lg leading-relaxed mb-8 font-medium">
            GlintFox wasn't born in a boardroom to follow trends; it was built in the trenches to set them. We saw an industry saturated with generic templates and vanity metrics, and we chose to do the exact opposite.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="p-5 rounded-2xl bg-neutral-50 border border-black/5 hover:border-[#00BAF5]/30 transition-colors">
              <h4 className="font-black text-lg text-[#0A0A0A] uppercase tracking-wide mb-2">The Vision</h4>
              <p className="text-[#0A0A0A]/60 text-sm leading-relaxed">To merge breathtaking, cinematic design with ruthless, data-driven conversion architecture.</p>
            </div>
            <div className="p-5 rounded-2xl bg-neutral-50 border border-black/5 hover:border-[#00BAF5]/30 transition-colors">
              <h4 className="font-black text-lg text-[#0A0A0A] uppercase tracking-wide mb-2">The Foundation</h4>
              <p className="text-[#0A0A0A]/60 text-sm leading-relaxed">Starting with elite brand identities, we engineered trust from the ground up for our very first pioneer clients.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-[#0A0A0A] tracking-wider uppercase">Scroll to continue</span>
            <div className="w-8 h-[1px] bg-[#0A0A0A]/20"></div>
            <ArrowRight className="w-4 h-4 text-[#00BAF5] animate-pulse" />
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
        <div className="max-w-2xl">
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#E38900] uppercase mb-4 block">
            Milestone 02 / The Evolution
          </span>
          <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-none mb-6">
            Scaling to <br />
            The Apex
          </h3>
          <p className="text-white/80 font-sans text-base sm:text-lg leading-relaxed mb-8 font-medium">
            From crafting singular brand identities to engineering full-force digital ecosystems. We evolved into a true catalyst, managing millions in ad spend and securing top-tier search dominance.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-10">
            <div className="flex-1 flex flex-col justify-center items-start border-l-2 border-[#00BAF5] pl-6">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-1">$50M+</span>
              <span className="text-xs font-bold text-white/50 uppercase tracking-widest">Client Revenue Generated</span>
            </div>
            <div className="flex-1 flex flex-col justify-center items-start border-l-2 border-[#E38900] pl-6">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-1">Top 1%</span>
              <span className="text-xs font-bold text-white/50 uppercase tracking-widest">SEO Dominance & ROAS</span>
            </div>
          </div>

          <button 
            onClick={() => {
              window.location.href = "/services"
            }}
            className="px-6 py-3.5 rounded-full bg-[#00BAF5] text-[#0A0A0A] hover:bg-white hover:scale-105 transition-all duration-300 font-bold text-xs tracking-wider uppercase flex items-center gap-2 group cursor-pointer shadow-[0_0_20px_rgba(0,186,245,0.4)]"
          >
            Explore Our Services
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
