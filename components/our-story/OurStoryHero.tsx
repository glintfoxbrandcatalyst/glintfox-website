"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const HERO = ourStoryContent.sections.hero

const STRONG_WHITE_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncG type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncB type='linear' slope='0.65' intercept='0.48'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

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
          className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"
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
          gradient="linear-gradient(180deg, #ffffff 0%, #ffffff 100%)"
          stroke="1.5px rgba(255, 255, 255, 0.35)"
          className="font-display text-[clamp(3.75rem,13vw,13rem)] leading-[0.86] tracking-[-0.03em] drop-shadow-[0_14px_38px_rgba(0,0,0,0.85)] select-none"
          style={{
            backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(180deg, #ffffff 0%, #ffffff 100%)`,
            backgroundSize: "110px 110px, 100% 100%",
            backgroundBlendMode: "multiply, normal",
          }}
        >
          {HERO.title}
        </GrainHeading>
      </motion.div>
    </section>
  )
}
