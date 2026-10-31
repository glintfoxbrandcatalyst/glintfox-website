"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export default function CameraHero() {
  return (
    // <section className="relative w-full bg-[#0a0a0a] text-white overflow-hidden pt-14 md:pt-16">
    //   {/* Full-width 16:9 container matching image aspect ratio: zero left/right gaps and zero cropping */}
    //   <div className="relative w-full aspect-video flex flex-col items-center justify-start">
    //     <Image
    //       src="/bts-vid/videography-herov3.jpeg"
    //       alt="Cinematography Hero"
    //       fill
    //       priority
    //       sizes="100vw"
    //       className="object-cover object-center select-none pointer-events-none"
    //     />
   <section className="relative w-full bg-black text-white overflow-hidden pt-14 md:pt-16 flex items-center justify-center">
      {/* Aspect-ratio locked container so the entire viewfinder frame is visible without cropping */}
      <div className="relative w-full aspect-video max-h-[calc(100vh-3.5rem)] md:max-h-[calc(100vh-4rem)] flex flex-col items-center justify-start">
        <Image
          src="/bts-vid/videography-herov3 (Edited).jpeg"
          alt="Cinematography Hero"
          fill
          priority
          sizes="100vw"
          className="object-contain object-center select-none pointer-events-none"
        />

        {/* Top Overlay Typography matching reference */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 pt-[6%] sm:pt-[5%] md:pt-[4.5%] flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex flex-col items-end"
          >
            <h1 className="font-display font-black uppercase text-[#FFC400] text-2xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] select-none text-center">
              CINEMATOGRAPHY
            </h1>
            <p className="mt-1 sm:mt-2 font-sans font-extrabold uppercase text-white text-[9px] sm:text-sm md:text-lg lg:text-xl tracking-[0.12em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] select-none">
              ART OF CINEMATOGRAPHY
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
