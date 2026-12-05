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
    if (!isMounted || isMobile) return

    const mm = gsap.matchMedia()

    mm.add({
      isDesktop: "(min-width: 768px)"
    }, () => {
      // Set initial states for all cards dynamically
      LOOP_IMAGES.forEach((_, idx) => {
        const card = cardsRef.current[idx]
        if (!card) return
        const config = getCardConfig(idx, ZOOM_INDEX, false)

        let initialX = (idx - ZOOM_INDEX) * 300 // tighter spacing to reduce the gap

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
        rotate: -5,
        scale: 1.05,
        x: 1000,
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
          x: "-100vw", // Image slides completely out left
          y: 0,
          duration: 1,
          ease: "power2.inOut"
        }, 2.5)
      }

      tl.to(panel1Ref.current, {
        x: "-100vw", // slides in from right to cover the full screen
        y: 0,
        duration: 1,
        ease: "power2.inOut"
      }, 2.5)

      // STAGE 4: Horizontal Scroll to Panel 2 (80% to 100% of scroll)
      tl.to(panel1Ref.current, {
        x: "-200vw", // slides out left
        y: 0,
        duration: 1,
        ease: "power2.inOut"
      }, 3.5)

      tl.to(panel2Ref.current, {
        x: "-100vw", // slides in from right to cover the full screen
        y: 0,
        duration: 1,
        ease: "power2.inOut"
      }, 3.5)

    }, containerRef)

    ScrollTrigger.refresh()

    return () => mm.revert()
  }, [isMounted, isMobile])

  // SSR Fallback (Simple elegant representation before client-side hydration)
  if (!isMounted) {
    return (
      <section className="relative w-full py-32 bg-background text-foreground flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black uppercase text-foreground mb-12 text-center">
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

  if (isMobile) {
    return (
      <div className="w-full flex flex-col bg-background text-foreground">
        {/* Header & Main Image */}
        <section className="relative w-full py-10 px-6 flex flex-col items-center justify-center">
          <div className="text-center mb-10">
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase mb-3 block">
              Our Journey
            </span>
            <h2 className="text-4xl font-black uppercase text-foreground leading-none tracking-tight">
              The GlintFox <br/><span className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--foreground)" }}>Catalyst</span>
            </h2>
          </div>
          <div className="w-full h-[400px] rounded-3xl overflow-hidden relative shadow-lg">
            <Image
              src="/images/glintfox_zoom_main.png"
              alt="GlintFox Catalyst"
              fill
              className="object-cover"
              priority
            />
          </div>
        </section>

        {/* Panel 1 */}
        <section className="w-full px-6 py-10">
          <div className="flex flex-col gap-10">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase mb-4 block">
                Milestone 01 / The Genesis
              </span>
              <h3 className="font-display font-black text-4xl uppercase tracking-tight text-foreground leading-none mb-6">
                Forging a <br />
                New Standard
              </h3>
              <p className="text-foreground-secondary font-sans text-base leading-relaxed font-medium">
                GlintFox wasn&apos;t born in a boardroom to follow trends; it was built in the trenches to set them. We saw an industry saturated with generic templates and vanity metrics, and we chose to do the exact opposite.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="p-6 rounded-3xl bg-surface border border-border shadow-sm">
                <h4 className="font-black text-xl text-foreground uppercase tracking-wide mb-3">The Vision</h4>
                <p className="text-foreground-secondary text-sm leading-relaxed">To merge breathtaking, cinematic design with ruthless, data-driven conversion architecture.</p>
              </div>
              <div className="p-6 rounded-3xl bg-surface border border-border shadow-sm">
                <h4 className="font-black text-xl text-foreground uppercase tracking-wide mb-3">The Foundation</h4>
                <p className="text-foreground-secondary text-sm leading-relaxed">Starting with elite brand identities, we engineered trust from the ground up for our very first pioneer clients.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Panel 2 */}
        <section className="w-full bg-background-elevated text-foreground border-t border-border px-6 py-20">
          <div className="flex flex-col gap-12">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#E38900] uppercase mb-4 block">
                Milestone 02 / The Evolution
              </span>
              <h3 className="font-display font-black text-4xl uppercase tracking-tight text-white leading-none mb-6">
                Scaling to <br />
                The Apex
              </h3>
              <p className="text-white/80 font-sans text-base leading-relaxed mb-8 font-medium">
                From crafting singular brand identities to engineering full-force digital ecosystems. We evolved into a true catalyst, managing millions in ad spend and securing top-tier search dominance.
              </p>
              <button
                onClick={() => {
                  window.location.href = "/services"
                }}
                className="px-6 py-4 rounded-full bg-[#E38900] text-[#0A0A0A] font-black text-xs tracking-widest uppercase flex items-center gap-3 w-fit hover:bg-white transition-colors"
              >
                Explore Our Services
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-5xl font-black text-white tracking-tighter mb-2 block">$50M+</span>
                <span className="text-xs font-bold text-[#E38900] uppercase tracking-widest">Client Revenue Generated</span>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-5xl font-black text-white tracking-tighter mb-2 block">Top 1%</span>
                <span className="text-xs font-bold text-[#E38900] uppercase tracking-widest">SEO Dominance & ROAS</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-background text-foreground overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Title Header (Fades out early) */}
      <div
        ref={headerRef}
        className="absolute top-20 md:top-28 text-center z-40 px-6 max-w-none pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest text-brand-accent uppercase mb-3 block">
          Our Journey
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-foreground leading-none tracking-tight">
          The GlintFox <span className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--foreground)" }}>Catalyst</span>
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
              className={`absolute overflow-hidden pointer-events-auto transition-shadow duration-300 ${isZoomCard
                  ? "rounded-none shadow-[0_25px_60px_rgba(0,0,0,0.25)] z-30"
                  : "rounded-none shadow-lg border border-border opacity-90 z-20"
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

      {/* STAGE 3 PANEL: Slide-in details panel */}
      <div
        ref={panel1Ref}
        className="absolute w-full h-screen bg-background-elevated text-foreground flex flex-col justify-center px-8 sm:px-16 md:px-24 py-12 z-30 border-l border-border"
        style={{
          left: isMobile ? "0" : "100vw",
          top: isMobile ? "100vh" : "0",
          willChange: "transform",
        }}
      >
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-brand-accent uppercase mb-4 block">
              Milestone 01 / The Genesis
            </span>
            <h3 className="font-display font-black text-4xl sm:text-5xl md:text-7xl uppercase tracking-tight text-foreground leading-none mb-6">
              Two founders,<br />
              one team
            </h3>
            <p className="text-foreground-secondary font-sans text-base sm:text-xl leading-relaxed font-medium mb-8">
              GlintFox began in Karachi with two founders and one idea. Bilal brings the data and Munazza brings the creative eye. We built an agency where strategy, design and production sit together, so your brand never gets passed around.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-foreground tracking-wider uppercase">Scroll to continue</span>
              <div className="w-8 h-[1px] bg-border-strong"></div>
              <ArrowRight className="w-4 h-4 text-brand-accent animate-pulse" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="p-8 rounded-3xl bg-surface border border-border hover:border-accent-hover/40 transition-colors">
              <h4 className="font-black text-2xl text-foreground uppercase tracking-wide mb-3">The Vision</h4>
              <p className="text-foreground-secondary text-base leading-relaxed">Creative that converts. One team makes the work and measures it, so every idea has to earn its place.</p>
            </div>
            <div className="p-8 rounded-3xl bg-surface border border-border hover:border-accent-hover/40 transition-colors">
              <h4 className="font-black text-2xl text-foreground uppercase tracking-wide mb-3">The Foundation</h4>
              <p className="text-foreground-secondary text-base leading-relaxed">We built the studio around one rule: no hand-offs. Strategy, creative and production stay under one roof in Karachi.</p>
            </div>
          </div>
        </div>
      </div>

      {/* STAGE 4 PANEL: Second Slide-in panel */}
      <div
        ref={panel2Ref}
        className="absolute w-full h-screen bg-background text-foreground flex flex-col justify-center px-8 sm:px-16 md:px-24 py-12 z-35 border-l border-border"
        style={{
          left: isMobile ? "0" : "100vw", // sits offscreen right initially
          top: isMobile ? "100vh" : "0",
          willChange: "transform",
        }}
      >
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 md:order-1 flex flex-col gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-accent-hover/50 transition-colors">
              <span className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-2 block">9</span>
              <span className="text-sm font-bold text-[#E38900] uppercase tracking-widest">Services under one roof</span>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-accent-hover/50 transition-colors">
              <span className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-2 block">3</span>
              <span className="text-sm font-bold text-[#E38900] uppercase tracking-widest">Ad platforms we run: Google, Meta, TikTok</span>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#E38900] uppercase mb-4 block">
              Milestone 02 / The Evolution
            </span>
            <h3 className="font-display font-black text-4xl sm:text-5xl md:text-7xl uppercase tracking-tight text-white leading-none mb-6">
             Growing,  <br />
            still one team
            </h3>
            <p className="text-white/80 font-sans text-base sm:text-xl leading-relaxed mb-10 font-medium">
              Today we work from our office in DHA Phase 6, Karachi. SEO, paid ads, web, CGI animation and commercial video all sit under one roof, so your campaign stays consistent from first idea to final cut.
            </p>

            <button
              onClick={() => {
                window.location.href = "/services"
              }}
              className="px-8 py-4 rounded-full bg-[#E38900] text-[#0A0A0A] hover:bg-white hover:scale-105 transition-all duration-300 font-black text-sm tracking-widest uppercase flex items-center gap-3 group cursor-pointer shadow-[0_0_30px_rgba(0,186,245,0.3)] w-fit"
            >
              Explore Our Services
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Initial Scroll Indicator Hint */}
      <div
        ref={hintRef}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-foreground-muted z-40 pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-foreground-secondary" />
        </motion.div>
      </div>
    </div>
  )
}
