"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const STORY = ourStoryContent.sections.storyNarrative

const HEADLINE_WHITE_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncG type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncB type='linear' slope='0.65' intercept='0.48'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

interface StoryNarrativeProps {
  imageSrc?: string
  imageAlt?: string
}

export default function StoryNarrative({
  imageSrc = STORY.image.src,
  imageAlt = STORY.image.alt,
}: StoryNarrativeProps) {
  return (
    <section className="relative w-full border-b border-white/[0.1] bg-[#050507] text-foreground overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left Side: Full-Bleed 4:3 Placeholder Image (exact Unanim 50/50 split ratio) */}
        <div className="w-full aspect-[4/3] border-b lg:border-b-0 lg:border-r border-white/[0.1] bg-[#0a0b10] overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1.0, delay: 0.55, ease: "easeOut" }}
            className="relative w-full h-full"
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
            <NoiseLayer opacity={0.18} />
          </motion.div>
        </div>

        {/* Right Side: Refined Unanim-Style Editorial Typography Column */}
        <div className="relative flex flex-col justify-between px-8 py-10 sm:px-14 sm:py-12 lg:px-16 xl:px-20 lg:py-11 bg-white/[0.015] backdrop-blur-xl">
          <NoiseLayer opacity={0.18} />
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col justify-between h-full"
          >

          {/* Top Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-4"
          >
            <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#EDA100] uppercase">
              {STORY.eyebrow}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              {STORY.locationTag}
            </span>
          </motion.div>

          {/* Center Indented Editorial Headline + Clean Body Stack */}
          <div className="relative z-10 my-6 lg:my-6 max-w-[540px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <GrainHeading
                as="h2"
                gradient="linear-gradient(180deg, #ffffff 0%, #ffffff 100%)"
                stroke="0.75px rgba(255, 255, 255, 0.25)"
                className="block whitespace-normal px-0 py-0 font-display text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3rem] font-semibold normal-case leading-[1.08] tracking-[-0.025em] drop-shadow-none"
                style={{
                  backgroundImage: `${HEADLINE_WHITE_GRAIN_URI}, linear-gradient(180deg, #ffffff 0%, #ffffff 100%)`,
                  backgroundSize: "110px 110px, 100% 100%",
                  backgroundBlendMode: "multiply, normal",
                }}
              >
                {STORY.headline}
              </GrainHeading>
            </motion.div>

            <div className="mt-6 lg:mt-7 max-w-[440px] flex flex-col gap-4 font-display">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="text-base sm:text-lg font-normal leading-[1.55] text-white/80"
              >
                {STORY.statement}
              </motion.p>
{/* 
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.3 }}
                className="text-sm sm:text-[15px] font-normal text-white/65 leading-[1.75]"
              >
                Too many agencies hand you a template and a report full of numbers that do not matter. We wanted something better: cinematic creative that looks and feels like your brand, backed by data you can check. We could not find that in one place, so we built it ourselves.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.4 }}
                className="text-sm sm:text-[15px] font-normal text-white/65 leading-[1.75]"
              >
                So we built one team. Munazza leads the creative. Bilal leads the growth. There are no hand-offs, so your idea reaches the screen the way we pitched it, and every frame is built to bring you real customers. You talk to one team, from first call to final cut.
              </motion.p> */}
            </div>
          </div>

          {/* Bottom Scroll Cue */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-4 text-white/60"
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
              {STORY.scrollLabel}
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#EDA100]"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.div>
          </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
