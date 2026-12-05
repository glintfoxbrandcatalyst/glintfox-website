"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const founders = [
  {
    name: "Bilal",
    role: "Founder & Growth Architect",
    image: "/bilal-potrait.jpeg",
    bio: "The strategist behind the scale. Bilal engineers the ruthless, data-driven systems that turn creative vision into measurable revenue. His deep expertise in performance marketing ensures every campaign hits the apex of its potential.",
    color: "#E38900", // Cyan
  },
  {
    name: "Munazza",
    role: "Founder & Creative Director",
    image: "/munazza-potrait.jpeg",
    bio: "The visionary behind the aesthetic. Munazza crafts the cinematic, trust-building identities that set GlintFox clients apart. Her eye for design merges art with conversion psychology to create truly unforgettable brands.",
    color: "#E38900", // Orange
  }
]

export default function Founders() {
  return (
    <section className="relative w-full py-14 md:py-32 bg-background text-foreground overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-24 gap-8 text-center md:text-left">
          <div className="max-w-2xl">
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-brand-accent uppercase mb-4 block">
              The Architects
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-none tracking-tight text-foreground">
              Meet The <br className="hidden md:block" />
              <span className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--foreground)" }}>Founders</span>
            </h2>
          </div>
          <p className="text-foreground-secondary text-base md:text-xl max-w-md font-medium leading-relaxed">
            The duo merging breathtaking cinematic design with ruthless data-driven conversion architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {founders.map((founder, idx) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              className="group relative flex flex-col"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-3xl mb-8 bg-surface border border-border">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top filter scale-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />

                {/* Decorative border that appears on hover */}
                <div
                  className="absolute inset-0 border-[3px] rounded-3xl z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ borderColor: founder.color }}
                ></div>
              </div>

              {/* Content */}
              <div className="flex flex-col relative z-20 px-2">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-black uppercase tracking-wide mb-2 text-foreground">
                      {founder.name}
                    </h3>
                    <p
                      className="text-xs md:text-sm font-bold tracking-widest uppercase"
                      style={{ color: founder.color }}
                    >
                      {founder.role}
                    </p>
                  </div>
                </div>
                <p className="text-foreground-secondary text-base md:text-lg leading-relaxed font-medium">
                  {founder.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
