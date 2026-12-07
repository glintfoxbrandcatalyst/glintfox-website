"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { NoiseLayer } from "./NoiseLayer"

interface StoryNarrativeProps {
  imageSrc?: string
  imageAlt?: string
}

export default function StoryNarrative({
  imageSrc = "/our-story-placeholder.jpg",
  imageAlt = "GlintFox Studio",
}: StoryNarrativeProps) {
  return (
    <section className="relative w-full border-b border-white/[0.1] bg-[#050507] text-foreground overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left Side: Full-Bleed 4:3 Placeholder Image (exact Unanim 50/50 split ratio) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="w-full aspect-[4/3]"
        >
          <div className="relative w-full h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.1] bg-[#0a0b10]">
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
          </div>
        </motion.div>

        {/* Right Side: Refined Unanim-Style Editorial Typography Column */}
        <div className="relative flex flex-col justify-between px-8 py-10 sm:px-14 sm:py-12 lg:px-16 xl:px-20 lg:py-11 bg-white/[0.015] backdrop-blur-xl">
          <NoiseLayer opacity={0.18} />

          {/* Top Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-4"
          >
            <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#EDA100] uppercase">
              01 / The Origin
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              Karachi · Independent Studio
            </span>
          </motion.div>

          {/* Center Indented Editorial Headline + Clean Body Stack */}
          <div className="relative z-10 my-6 lg:my-6 max-w-[540px]">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="indent-[3rem] sm:indent-[4.5rem] lg:indent-[5.5rem] font-display text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3rem] font-medium normal-case leading-[1.08] tracking-[-0.025em] text-white"
            >
              We got tired of{" "}
              <span
                className="whitespace-nowrap text-transparent"
                style={{ WebkitTextStroke: "1.15px rgba(248, 250, 252, 0.85)" }}
              >
                cookie-cutter
              </span>{" "}
              agencies and templates.
            </motion.h2>

            <div className="mt-6 lg:mt-7 max-w-[440px] flex flex-col gap-4 font-display">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="text-base sm:text-lg font-normal leading-[1.55] text-white/80"
              >
                We started GlintFox because brands deserve more than a template, and clients deserve numbers they can trust.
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
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-4 text-white/60"
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
              Scroll to explore our journey
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#EDA100]"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
