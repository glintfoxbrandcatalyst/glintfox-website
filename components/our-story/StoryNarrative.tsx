"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const STORY = ourStoryContent.sections.storyNarrative

export default function StoryNarrative() {
  return (
    <section className="relative w-full flex flex-col border-b border-white/[0.1] bg-[#040406] overflow-hidden">
      <NoiseLayer opacity={0.14} />

      {/* Full-Width & Full-Height Obsidian Editorial Canvas */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-12 md:px-16 md:py-14 lg:px-20 lg:py-16"
      >


        {/* Center Editorial Statement */}
        <div className="relative z-10 mx-auto my-12 sm:my-16 md:my-20 flex max-w-4xl flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 sm:mb-7 font-display text-xs sm:text-sm md:text-base font-normal tracking-wide text-white/65"
          >
            {STORY.eyebrow}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <GrainHeading
              as="h2"
              gradient="linear-gradient(125deg, #ffffff 0%, #f1f5f9 28%, #8ea4c2 52%, #e89b63 76%, #d96b38 100%)"
              stroke="0.5px rgba(255, 255, 255, 0.14)"
              className="block whitespace-normal px-0 py-1 font-display text-[clamp(1.85rem,5.4vw,4.35rem)] font-medium normal-case leading-[1.08] tracking-[-0.03em] drop-shadow-none"
            >
              {STORY.headline}
            </GrainHeading>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 sm:mt-10 max-w-lg font-display text-xs sm:text-sm md:text-[15px] font-normal leading-[1.7] text-white/55"
          >
            {STORY.statement}
          </motion.p>
        </div>

        {/* Subtle Bottom Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative z-10 flex items-center justify-center gap-2.5 text-white/45"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            {STORY.scrollLabel}
          </span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-[#EDA100]"
          >
            <ArrowDown className="h-3 w-3" />
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  )
}
