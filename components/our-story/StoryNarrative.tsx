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
  imageSrc = "/our-story.jpeg",
  imageAlt = "GlintFox Studio",
}: StoryNarrativeProps) {
  return (
    <section className="relative w-full border-b border-white/[0.1] bg-background text-foreground overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Side: Full-Bleed Image Slot (no outer padding/margins) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="lg:col-span-6 w-full"
        >
          <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[560px] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.1] bg-white/[0.02]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/45 via-transparent to-transparent"
            />
            <NoiseLayer opacity={0.16} />
          </div>
        </motion.div>

        {/* Right Side: Unanim-Style Indented Editorial Headline + Clean Body Stack */}
        <div className="lg:col-span-6 flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-12 lg:px-16 xl:px-20 lg:py-14">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#EDA100] uppercase mb-5 block"
            >
              The Origin
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="indent-[3rem] sm:indent-[5rem] lg:indent-[6.5rem] font-display text-3xl sm:text-4xl lg:text-[3rem] xl:text-[3.35rem] font-medium normal-case leading-[1.1] tracking-[-0.025em] text-white"
            >
              We got tired of{" "}
              <span
                className="whitespace-nowrap text-transparent"
                style={{ WebkitTextStroke: "1.2px rgba(248, 250, 252, 0.85)" }}
              >
                cookie-cutter
              </span>{" "}
              agencies and templates.
            </motion.h2>

            {/* Editorial copy stack with clean breathing room */}
            <div className="mt-7 lg:mt-8 max-w-[440px] flex flex-col gap-4 font-display">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-base sm:text-lg font-medium leading-[1.45] text-white/95"
              >
                We started GlintFox because brands deserve more than a template, and clients deserve numbers they can trust.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-sm sm:text-[15px] font-normal text-white/65 leading-[1.7]"
              >
                Too many agencies hand you a template and a report full of numbers that do not matter. We wanted something better: cinematic creative that looks and feels like your brand, backed by data you can check. We could not find that in one place, so we built it ourselves.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-sm sm:text-[15px] font-normal text-white/65 leading-[1.7]"
              >
                So we built one team. Munazza leads the creative. Bilal leads the growth. There are no hand-offs, so your idea reaches the screen the way we pitched it, and every frame is built to bring you real customers. You talk to one team, from first call to final cut.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="mt-2 flex items-center gap-3 text-white/60"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
                  Scroll to explore our journey
                </span>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#EDA100]"
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
