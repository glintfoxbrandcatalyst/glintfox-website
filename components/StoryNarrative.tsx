"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export default function StoryNarrative() {
  return (
    <section className="w-full py-10 md:py-32 bg-background text-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16 md:gap-24">

        {/* Section 1: The Hook */}
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] md:text-xs font-bold tracking-widest text-brand-accent uppercase mb-6 block"
          >
            The Origin
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[1.1] tracking-tight text-foreground"
          >
            We got tired of <span className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--foreground)" }}>cookie-cutter</span> agencies and templates.
          </motion.h2>
        </div>

        {/* Section 2: The Ethos/Manifesto */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
          <div className="md:col-span-5 flex flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-xl md:text-3xl font-medium leading-tight text-foreground"
            >
              We started GlintFox because brands deserve more than a template, and clients deserve numbers they can trust.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 w-24 bg-brand-accent origin-left"
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base md:text-xl text-foreground-secondary leading-relaxed font-sans"
            >
              Too many agencies hand you a template and a report full of numbers that do not matter. We wanted something better: cinematic creative that looks and feels like your brand, backed by data you can check. We could not find that in one place, so we built it ourselves.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-xl text-foreground-secondary leading-relaxed font-sans"
            >
              So we built one team. Munazza leads the creative. Bilal leads the growth. There are no hand-offs, so your idea reaches the screen the way we pitched it, and every frame is built to bring you real customers. You talk to one team, from first call to final cut.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 flex items-center gap-3 text-foreground-muted"
            >
              <span className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-foreground-secondary">
                Scroll to explore our journey
              </span>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-8 h-8 rounded-full border border-border-strong flex items-center justify-center text-brand-accent"
              >
                <ArrowDown className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}
