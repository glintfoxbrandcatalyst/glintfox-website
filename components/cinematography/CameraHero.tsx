"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import cinematographyContent from "@/content/services/cinematography.json"

const HERO = cinematographyContent.sections.hero

export default function CameraHero() {
  return (
    <section className="relative w-full bg-background text-white overflow-hidden pt-14 md:pt-16">
      <div className="relative w-full">
        <Image
          src={HERO.image.src}
          alt={HERO.image.alt}
          width={2520}
          height={1080}
          priority
          sizes="100vw"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* Deep seamless bottom fade to merge hero into next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[62%]"
          style={{
            background:
              "linear-gradient(to top, var(--background) 0%, var(--background) 12%, rgba(5, 5, 7, 0.85) 36%, rgba(5, 5, 7, 0.36) 66%, transparent 100%)",
          }}
        />

        {/* Bottom-Centered Hero Typography */}
        <div className="pointer-events-none absolute inset-0 z-10 flex w-full flex-col items-center justify-end px-4 pb-6 text-center sm:px-10 sm:pb-10 md:pb-14 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex flex-col items-start text-left"
          >
            <p className="mb-1 sm:mb-2 font-sans font-extrabold uppercase text-[var(--brand-ember)] text-[clamp(1.2rem,3.2vw,3.25rem)] leading-none tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] ml-3">
              {HERO.eyebrow}
            </p>
            <h1 className="font-display font-black uppercase text-white text-[clamp(3rem,10.8vw,11.5rem)] tracking-tight leading-[0.88] drop-shadow-[0_10px_36px_rgba(0,0,0,0.85)]">
              {HERO.headline}
            </h1>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
