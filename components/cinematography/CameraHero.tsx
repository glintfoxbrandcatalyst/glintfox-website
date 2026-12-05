"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export default function CameraHero() {
  return (
    <section className="relative w-full bg-black text-white overflow-hidden pt-14 md:pt-16">
      <div className="relative w-full">
        <Image
          src="/new-images/cinematography-header.png"
          alt="Cinematography Hero"
          width={2520}
          height={1080}
          priority
          sizes="100vw"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* Subtle bottom vignette for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        />

        {/* Bottom-Centered Hero Typography */}
        <div className="pointer-events-none absolute inset-0 z-10 flex w-full flex-col items-center justify-end px-4 pb-6 text-center sm:px-10 sm:pb-10 md:pb-14 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex flex-col items-center text-center"
          >
            <p className="mb-1 sm:mb-2 font-sans font-extrabold uppercase text-white/90 text-[10px] sm:text-sm md:text-lg lg:text-xl tracking-[0.22em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              ART OF
            </p>
            <h1 className="font-display font-black uppercase text-[#FFC400] text-2xl sm:text-4xl md:text-6xl lg:text-7xl tracking-tight leading-none drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)]">
              CINEMATOGRAPHY
            </h1>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
