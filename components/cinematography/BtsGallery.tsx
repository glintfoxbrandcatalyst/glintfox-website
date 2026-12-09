"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { GrainHeading } from "@/components/ui/GrainHeading"
import cinematographyContent from "@/content/services/cinematography.json"

const BTS = cinematographyContent.sections.behindTheScenes
const BTS_COLORS = ["#E38900", "#CD0140", "#E38900"]
const BTS_ITEMS = BTS.items.map((item, idx) => ({
  image: item.image,
  title: item.title,
  tag: item.tag,
  desc: item.description,
  color: BTS_COLORS[idx % BTS_COLORS.length],
}))

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
}

export default function BtsGallery() {
  return (
    <section
      id="bts-gallery"
      className="relative w-full py-24 md:py-36 bg-background text-white overflow-hidden px-6"
    >
      {/* Background radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none z-0"
        style={{
          background:
            "radial-gradient(48% 48% at 50% 50%, rgba(171, 50, 0, 0.14) 0%, rgba(171, 50, 0, 0.04) 48%, transparent 74%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <Badge
            variant="dark"
            className="mb-6 border-[#AB3200]/60 bg-[#AB3200]/20 text-[#ff8b5c] font-mono tracking-widest text-[10px] uppercase"
          >
            {BTS.badge}
          </Badge>
          <GrainHeading>{BTS.heading}</GrainHeading>
          <p className="mt-4 text-xs sm:text-sm text-neutral-450 font-sans max-w-md font-semibold leading-relaxed">
            {BTS.description}
          </p>
        </div>

        {/* Responsive Staggered Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
        >
          {BTS_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 50px -12px rgba(171, 50, 0, 0.45)",
              }}
              className="group relative rounded-3xl overflow-hidden bg-neutral-950 p-4 transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-neutral-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark color gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />

                {/* Category tag */}
                <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
                  {item.tag}
                </span>
              </div>

              {/* Text Area */}
              <div className="flex flex-col flex-grow px-2 pb-2">
                <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-white mb-2 transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="text-neutral-450 font-sans text-xs sm:text-sm leading-relaxed font-semibold">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
