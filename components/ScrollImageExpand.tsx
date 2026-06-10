"use client"

import React, { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"

export default function ScrollImageExpand() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Track scroll progress of the entire 300vh section container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // State to manage window dimensions responsively on the client
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 })
  const [isMobile, setIsMobile] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Start dimensions of the center image card
  const startW = isMobile ? 160 : 320
  const startH = isMobile ? 240 : 480

  // 1. Background color transition (light to dark)
  const bgTransition = useTransform(
    scrollYProgress,
    [0.1, 0.65],
    ["#FAF9F6", "#0A0A0A"]
  )

  // 2. Section Header Text Animations
  const headerOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.25], [0, -60])

  // 3. Side Cards Animations (Translate out and fade out)
  // Left Outer Card
  const leftOuterX = useTransform(scrollYProgress, [0.05, 0.45], [0, isMobile ? -300 : -700])
  const leftOuterOpacity = useTransform(scrollYProgress, [0.05, 0.35], [1, 0])
  const leftOuterScale = useTransform(scrollYProgress, [0.05, 0.45], [1, 0.85])
  const leftOuterRotate = useTransform(scrollYProgress, [0, 0.45], [-6, -15])

  // Left Inner Card
  const leftInnerX = useTransform(scrollYProgress, [0.05, 0.45], [0, isMobile ? -180 : -400])
  const leftInnerOpacity = useTransform(scrollYProgress, [0.05, 0.4], [1, 0])
  const leftInnerScale = useTransform(scrollYProgress, [0.05, 0.45], [1, 0.9])
  const leftInnerRotate = useTransform(scrollYProgress, [0, 0.45], [-3, -8])

  // Right Inner Card
  const rightInnerX = useTransform(scrollYProgress, [0.05, 0.45], [0, isMobile ? 180 : 400])
  const rightInnerOpacity = useTransform(scrollYProgress, [0.05, 0.4], [1, 0])
  const rightInnerScale = useTransform(scrollYProgress, [0.05, 0.45], [1, 0.9])
  const rightInnerRotate = useTransform(scrollYProgress, [0, 0.45], [3, 8])

  // Right Outer Card
  const rightOuterX = useTransform(scrollYProgress, [0.05, 0.45], [0, isMobile ? 300 : 700])
  const rightOuterOpacity = useTransform(scrollYProgress, [0.05, 0.35], [1, 0])
  const rightOuterScale = useTransform(scrollYProgress, [0.05, 0.45], [1, 0.85])
  const rightOuterRotate = useTransform(scrollYProgress, [0, 0.45], [6, 15])

  // 4. Center Card Expansion Animations
  const centerWidth = useTransform(
    scrollYProgress,
    [0.15, 0.75],
    [startW, dimensions.width]
  )
  const centerHeight = useTransform(
    scrollYProgress,
    [0.15, 0.75],
    [startH, dimensions.height]
  )
  const borderRadius = useTransform(
    scrollYProgress,
    [0.15, 0.72],
    [24, 0]
  )

  // Dark overlay opacity inside the expanding image (makes text overlay readable)
  const overlayOpacity = useTransform(scrollYProgress, [0.2, 0.75], [0.15, 0.65])

  // 5. Immersive Text Content Reveal inside Center Card (Fades in when expanded)
  const contentOpacity = useTransform(scrollYProgress, [0.72, 0.9], [0, 1])
  const contentY = useTransform(scrollYProgress, [0.72, 0.9], [40, 0])

  // 6. Scroll Hint Animation (Bottom banner telling user to scroll)
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])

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
    <motion.div
      ref={containerRef}
      className="relative w-full h-[300vh] scroll-smooth"
      style={{ backgroundColor: bgTransition }}
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center items-center">
        
        {/* Section Heading Header (Fades out early) */}
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className="absolute top-16 md:top-24 text-center z-20 px-6 max-w-4xl"
        >
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase mb-3 block">
            Brand Evolution
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-none tracking-tight">
            Recode Your <br className="sm:hidden" />
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #0A0A0A" }}>
              Digital Presence
            </span>
          </h2>
        </motion.div>

        {/* Gallery Stage */}
        <div className="relative w-full h-full flex items-center justify-center">
          
          {/* LEFT OUTER CARD */}
          <motion.div
            style={{
              x: leftOuterX,
              opacity: leftOuterOpacity,
              scale: leftOuterScale,
              rotate: leftOuterRotate
            }}
            className="absolute shrink-0 w-[100px] h-[150px] md:w-[180px] md:h-[270px] rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-none left-[calc(50%-170px)] md:left-[calc(50%-420px)]"
          >
            <Image
              src="/images/strategy.png"
              alt="Strategy Card"
              fill
              sizes="(max-width: 768px) 100px, 180px"
              className="object-cover"
            />
          </motion.div>

          {/* LEFT INNER CARD */}
          <motion.div
            style={{
              x: leftInnerX,
              opacity: leftInnerOpacity,
              scale: leftInnerScale,
              rotate: leftInnerRotate
            }}
            className="absolute shrink-0 w-[120px] h-[180px] md:w-[230px] md:h-[340px] rounded-2xl overflow-hidden shadow-xl border border-[#0A0A0A]/5 pointer-events-none left-[calc(50%-110px)] md:left-[calc(50%-270px)] z-10"
          >
            <Image
              src="/images/vertex.png"
              alt="Vertex Card"
              fill
              sizes="(max-width: 768px) 120px, 230px"
              className="object-cover"
            />
          </motion.div>

          {/* CENTER CARD (EXPANDS TO FULL SCREEN) */}
          {/* Placeholder to keep layout stable */}
          <div className="w-[160px] h-[240px] md:w-[320px] md:h-[480px] shrink-0 pointer-events-none" />

          <motion.div
            style={{
              width: centerWidth,
              height: centerHeight,
              borderRadius: borderRadius,
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.25)] z-20 cursor-pointer"
          >
            {/* The Image */}
            <div className="relative w-full h-full">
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
            </div>
          </motion.div>

          {/* RIGHT INNER CARD */}
          <motion.div
            style={{
              x: rightInnerX,
              opacity: rightInnerOpacity,
              scale: rightInnerScale,
              rotate: rightInnerRotate
            }}
            className="absolute shrink-0 w-[120px] h-[180px] md:w-[230px] md:h-[340px] rounded-2xl overflow-hidden shadow-xl border border-[#0A0A0A]/5 pointer-events-none left-[calc(50%-10px)] md:left-[calc(50%+40px)] z-10"
          >
            <Image
              src="/images/seo.png"
              alt="SEO Card"
              fill
              sizes="(max-width: 768px) 120px, 230px"
              className="object-cover"
            />
          </motion.div>

          {/* RIGHT OUTER CARD */}
          <motion.div
            style={{
              x: rightOuterX,
              opacity: rightOuterOpacity,
              scale: rightOuterScale,
              rotate: rightOuterRotate
            }}
            className="absolute shrink-0 w-[100px] h-[150px] md:w-[180px] md:h-[270px] rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 pointer-events-none left-[calc(50%+70px)] md:left-[calc(50%+240px)]"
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

        {/* Scroll Indicator Hint at bottom (Fades out as user scrolls) */}
        <motion.div
          style={{ opacity: hintOpacity }}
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
        </motion.div>

      </div>
    </motion.div>
  )
}
