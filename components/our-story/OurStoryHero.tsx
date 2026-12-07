"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const HERO = ourStoryContent.sections.hero

export function OurStoryHero() {
  return (
    <section className="relative w-full min-h-[82vh] sm:min-h-[88vh] lg:min-h-[94vh] flex flex-col justify-end overflow-hidden border-b border-white/[0.1]">
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO.bannerImage.src}
          alt={HERO.bannerImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[center_35%] scale-[1.01]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#050507]/85 via-[#050507]/35 to-transparent"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/55 to-transparent"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 55% at 15% 100%, rgba(237, 161, 0, 0.16), transparent 65%), radial-gradient(60% 55% at 88% 100%, rgba(58, 130, 164, 0.18), transparent 65%)",
          }}
        />
        <NoiseLayer opacity={0.34} />
      </div>

      {/* Big Hero Title at Bottom of Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-10 lg:pb-12 text-center"
      >
        <GrainHeading
          as="h1"
          gradient="linear-gradient(95deg, rgba(255,224,130,0.96) 0%, rgba(237,161,0,0.94) 30%, rgba(248,250,252,0.86) 52%, rgba(58,130,164,0.94) 76%, rgba(0,180,255,0.96) 100%)"
          stroke="1.5px rgba(255, 255, 255, 0.28)"
          className="font-display text-[clamp(3.75rem,13vw,13rem)] leading-[0.86] tracking-[-0.03em] drop-shadow-[0_14px_38px_rgba(0,0,0,0.85)] select-none"
        >
          {HERO.title}
        </GrainHeading>
      </motion.div>
    </section>
  )
}
