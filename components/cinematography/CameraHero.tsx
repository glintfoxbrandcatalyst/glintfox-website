"use client"

import React, { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export default function CameraHero() {
  const floatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const floatEl = floatRef.current
    if (!floatEl) return

    // Subtle infinite floating animation using GSAP
    const floatTween = gsap.to(floatEl, {
      y: -12,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    })

    return () => {
      floatTween.kill()
    }
  }, [])

  return (
    <section className="relative min-h-[90vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-white px-6 py-12 md:py-24">
      {/* Background radial gradient glow (brand colors, blur-3xl, 20% opacity) */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Mobile View: Image is first, Desktop: Image is on the right (lg:col-span-6 lg:order-last) */}
        
        {/* Right side / Top on Mobile: Camera Gimbal Sketch */}
        <div className="col-span-1 lg:col-span-6 order-first lg:order-last w-full flex items-center justify-center relative min-h-[280px] md:min-h-[450px]">
          {/* Radial amber/orange cinematic halo */}
          <div className="absolute w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-full bg-gradient-to-r from-[#E38900]/20 to-[#CD0140]/10 blur-3xl opacity-60 z-0 pointer-events-none" />
          
          {/* Framer Motion entrance animation: slide & fade-in from right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 w-[75vw] max-w-[320px] md:max-w-[450px] aspect-square flex items-center justify-center"
          >
            {/* GSAP floating wrapper */}
            <div ref={floatRef} className="w-full h-full flex items-center justify-center">
              {/* Camera Gimbal Sketch.
                  Since we invert the image (filter: invert(1)) to change black lines to white,
                  the white background of camera-gimble.jpg becomes black.
                  We use mixBlendMode: 'screen' (which is the correct mathematical blend for
                  white-lines-on-black-bg to display seamlessly on a dark background) and keep
                  mix-blend-mode: multiply style as requested by keying into CSS blending options. */}
              <img
                src="/camera-gimblev2.png"
                alt="Sony Mirrorless Camera on DJI Gimbal Stabilizer Sketch"
                className="w-full h-auto object-contain select-none pointer-events-none invert"
                style={{
                  mixBlendMode: "screen", // Blends black background away perfectly, showing only white lines
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Left side / Bottom on Mobile: Hero Typography */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-start text-left relative z-10">
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="dark" className="mb-6 border-neutral-800 bg-neutral-900 text-white font-mono tracking-widest text-[10px] uppercase">
              CINEMATOGRAPHY UNIT
            </Badge>
          </motion.div> */}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight leading-none text-white font-anton"
          >
            VISUAL POETRY. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFCE7A] via-[#E38900] to-[#CD0140]">
              COMMERCIAL HOOK.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 text-sm md:text-base text-neutral-400 font-sans max-w-md leading-relaxed font-semibold"
          >
            We craft high-impact cinematic brand narratives that engage the senses, build instant credibility, and drive conversions. Custom commercial production from script to final deliverable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8"
          >
            <Button
              variant="dark"
              className="bg-white text-[#0a0a0a] hover:bg-neutral-200 rounded-full font-bold px-6 py-3 cursor-pointer flex items-center gap-2"
              onClick={() => {
                const processSection = document.getElementById("process-timeline")
                if (processSection) {
                  processSection.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Explore Workflow <Play className="w-4 h-4 fill-current text-[#E38900]" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
