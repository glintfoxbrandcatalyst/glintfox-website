"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function StoryNarrative() {
  return (
    <section className="w-full py-24 md:py-32 bg-[#FAF9F6] text-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16 md:gap-24">
        
        {/* Section 1: The Hook */}
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] md:text-xs font-bold tracking-widest text-[#00BAF5] uppercase mb-6 block"
          >
            The Origin
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[1.1] tracking-tight"
          >
            We got tired of <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #0A0A0A" }}>cookie-cutter</span> agencies treating brands like templates.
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
              className="text-xl md:text-3xl font-medium leading-tight"
            >
              GlintFox wasn't born in a corporate boardroom. It was forged in the trenches of performance marketing and creative strategy. 
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 w-24 bg-[#00BAF5] origin-left"
            />
          </div>
          
          <div className="md:col-span-7 flex flex-col gap-6">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base md:text-xl text-[#0A0A0A]/70 leading-relaxed font-sans"
            >
              We looked around and saw an industry saturated with vanity metrics, generic designs, and agencies that cared more about their retainers than their clients' actual growth. We knew there had to be a better way—a way to merge breathtaking, cinematic aesthetics with ruthless, data-driven conversion architectures.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-xl text-[#0A0A0A]/70 leading-relaxed font-sans"
            >
              So, we built it. We engineered a collective of growth-obsessed minds dedicated to one singular mission: forging digital identities that command attention, build unshakable trust, and relentlessly drive revenue.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 flex items-center gap-4"
            >
              <span className="text-sm font-black uppercase tracking-widest text-[#0A0A0A]">This is our ethos</span>
              <ArrowRight className="w-5 h-5 text-[#E38900]" />
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}
