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

export default function OurStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftTextRef = useRef<HTMLDivElement>(null)
  const rightTextRef = useRef<HTMLDivElement>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)
  const maskRectRef = useRef<SVGRectElement>(null)
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null)
  const subtextRef = useRef<HTMLDivElement>(null)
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
      // Create pinned scroll-scrub timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", // slowed down scroll speed significantly to make mask expansion smoother
          scrub: 1,      // smooth scrubbing
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        }
      })

      // 1. Move left text "OUR" to the left (pushed further to screen edges)
      tl.fromTo(leftTextRef.current,
        { x: 0 },
        {
          x: isMobile ? "-40vw" : "-45vw",
          ease: "none",
        },
        0
      )
      // Fade out left text early (complete fade out in first 35% of scroll depth)
      tl.fromTo(leftTextRef.current,
        { opacity: 1 },
        { opacity: 0, duration: 0.35, ease: "power1.in" },
        0
      )

      // 2. Move right text "STORY" to the right (pushed further to screen edges)
      tl.fromTo(rightTextRef.current,
        { x: 0 },
        {
          x: isMobile ? "40vw" : "45vw",
          ease: "none",
        },
        0
      )
      // Fade out right text early (complete fade out in first 35% of scroll depth)
      tl.fromTo(rightTextRef.current,
        { opacity: 1 },
        { opacity: 0, duration: 0.35, ease: "power1.in" },
        0
      )

      // 3. Fade in parent image container
      tl.fromTo(imageContainerRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none" },
        0
      )

      // 4. Animate the mask rect (revealing window) from small circle to full size rectangle
      const startSize = isMobile ? 50 : 80
      tl.fromTo(maskRectRef.current,
        {
          attr: {
            x: () => {
              const W = imageContainerRef.current?.offsetWidth || 0
              return W / 2 - startSize / 2
            },
            y: () => {
              const H = imageContainerRef.current?.offsetHeight || 0
              return H / 2 - startSize / 2
            },
            width: startSize,
            height: startSize,
            rx: startSize / 2,
          }
        },
        {
          attr: {
            x: 0,
            y: 0,
            width: () => imageContainerRef.current?.offsetWidth || 0,
            height: () => imageContainerRef.current?.offsetHeight || 0,
            rx: 0,
          },
          ease: "power1.inOut",
        },
        0
      )

      // 5. Morph displacement map scale to 0 (dotted circular edge to sharp clean rectangular edges)
      const startFilterScale = isMobile ? 35 : 65
      tl.fromTo(displacementRef.current,
        {
          attr: { scale: startFilterScale }
        },
        {
          attr: { scale: 0 },
          ease: "power1.inOut",
          onUpdate: function() {
            if (displacementRef.current && maskRectRef.current) {
              const scaleAttr = displacementRef.current.getAttribute("scale")
              const currentScale = scaleAttr ? parseFloat(scaleAttr) : 0
              if (currentScale < 0.5) {
                maskRectRef.current.setAttribute("filter", "none")
              } else {
                maskRectRef.current.setAttribute("filter", "url(#splatter-noise)")
              }
            }
          }
        },
        0
      )

      // 6. Fade out scroll hint early in the scroll progress
      tl.fromTo(hintRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
        },
        0
      )

      // 7. Fade in and slide up subtext near completion of the split
      tl.fromTo(subtextRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
        },
        0.55 // Animates when texts are sufficiently split
      )

    }, containerRef)

    // Recalculate ScrollTrigger parameters on mount
    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [isMounted, isMobile])

  // SSR Fallback (Clean static layout before mounting client-side)
  if (!isMounted) {
    return (
      <section id="our-story" className="relative w-full py-32 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
        <div className="text-center mb-8">
          <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase block">
            Get to Know Us
          </span>
        </div>
        <div className="flex items-center justify-center font-anton text-[#0A0A0A] text-[12vw] uppercase leading-none select-none">
          OUR STORY
        </div>
      </section>
    )
  }

  return (
    <section
      id="our-story"
      ref={containerRef}
      className="relative w-full h-screen bg-[#FAF9F6] overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Top Editorial Subheader */}
      <div className="absolute top-20 md:top-28 text-center z-10 pointer-events-none">
        <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase block">
          Get to Know Us
        </span>
      </div>

      {/* Inner animation wrapper with relative stacking context */}
      <div className="relative w-full max-w-7xl px-4 flex flex-col items-center justify-center z-10">
        
        {/* Animated text layer (placed in lower z-index stack layer) */}
        <div
          className="relative flex items-center justify-center w-full select-none"
          style={{ zIndex: 1 }}
        >
          {/* Left Container */}
          <div className="flex-1 flex justify-end">
            <div
              ref={leftTextRef}
              className="font-anton text-[14vw] md:text-[11vw] text-[#0A0A0A] leading-none uppercase tracking-tighter"
            >
              OUR
            </div>
          </div>

          {/* Spacer equal to normal word separation, leaving padding on sides of circle */}
          <div className="w-[90px] md:w-[140px] shrink-0" />

          {/* Right Container */}
          <div className="flex-1 flex justify-start">
            <div
              ref={rightTextRef}
              className="font-anton text-[14vw] md:text-[11vw] text-[#0A0A0A] leading-none uppercase tracking-tighter"
            >
              STORY
            </div>
          </div>

          {/* Static-Size Container wraps the revealing window (placed in higher z-index stack layer inside the text wrapper) */}
          <div
            ref={imageContainerRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none w-[90vw] h-[45vh] md:w-[65vw] md:h-[62vh]"
            style={{
              opacity: 0,
              zIndex: 10,
              mask: "url(#team-mask)",
              WebkitMask: "url(#team-mask)",
            }}
          >
            {/* The actual team image (static size centered inside the masked container) */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-auto"
            >
              <Image
                src="/images/team_story.png"
                alt="Our Story Team"
                fill
                className="object-cover max-w-none"
                priority
              />
            </div>

            {/* SVG filter and mask definitions (visually hidden) */}
            <svg width="0" height="0" className="absolute pointer-events-none">
              <defs>
                <filter id="splatter-noise" x="-30%" y="-30%" width="160%" height="160%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.08"
                    numOctaves="4"
                    result="noise"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                    result="threshold"
                  />
                  <feDisplacementMap
                    ref={displacementRef}
                    in="SourceGraphic"
                    in2="threshold"
                    scale={isMobile ? 35 : 65}
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>

                <mask id="team-mask" maskUnits="userSpaceOnUse">
                  <rect x="0" y="0" width="100%" height="100%" fill="black" />
                  <rect
                    ref={maskRectRef}
                    x="0"
                    y="0"
                    width="0"
                    height="0"
                    rx="0"
                    fill="white"
                    filter="url(#splatter-noise)"
                  />
                </mask>
              </defs>
            </svg>
          </div>
        </div>
        
        {/* Description tagline fading in at the end of the reveal */}
        <div
          ref={subtextRef}
          className="absolute bottom-16 md:bottom-20 text-center max-w-md px-6 z-10 pointer-events-auto"
          style={{
            opacity: 0,
            transform: "translateY(30px)",
          }}
        >
          <span className="text-[10px] md:text-xs font-bold text-[#0A0A0A]/40 tracking-widest uppercase mb-2 block">
            Who We Are
          </span>
          <p className="text-sm md:text-base font-semibold text-[#0A0A0A]/80 font-sans leading-relaxed">
            We are a collective of digital innovators, creative minds, and growth engineers dedicated to scaling your brand momentum and recoding your digital impact.
          </p>
        </div>
      </div>

      {/* Scroll indicator hint at the bottom */}
      <div
        ref={hintRef}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-[#0A0A0A]/40 z-10 pointer-events-none"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">
          Scroll to read
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#0A0A0A]/60" />
        </motion.div>
      </div>
    </section>
  )
}
