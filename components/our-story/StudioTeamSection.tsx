"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const TEAM = ourStoryContent.sections.studioAndTeam.team

export function StudioTeamSection() {
  return (
    <section className="relative w-full border-b border-white/[0.1] bg-[#050507] text-white overflow-hidden">
      <div className="w-full divide-y divide-white/[0.08]">
        {TEAM.map((member, idx) => {
          // Row 1 (idx 0): Text Left, Image Right
          // Row 2 (idx 1): Image Left, Text Right
          const isImageLeft = idx % 2 === 1
          const accentColor = idx % 2 === 0 ? "#EDA100" : "#3A82A4"

          const textBlock = (
            <div
              className={`relative overflow-hidden flex flex-col justify-center px-8 py-10 sm:px-14 sm:py-12 lg:px-16 xl:px-20 lg:py-11 bg-white/[0.02] md:backdrop-blur-xl ${
                isImageLeft
                  ? "lg:order-2 lg:border-l border-white/[0.08]"
                  : "lg:order-1 lg:border-r border-white/[0.08]"
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    idx % 2 === 0
                      ? "radial-gradient(60% 80% at 0% 100%, rgba(237, 161, 0, 0.12), transparent 70%)"
                      : "radial-gradient(60% 80% at 100% 100%, rgba(58, 130, 164, 0.14), transparent 70%)",
                }}
              />
              <NoiseLayer opacity={0.22} />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 max-w-lg"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: accentColor }}
                  >
                    {member.index} / Founder
                  </span>
                  <span className="h-px w-8 bg-white/20" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                    {member.role}
                  </span>
                </div>

                <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-white">
                  {member.name}
                </h3>

                <p className="mt-5 font-display text-sm sm:text-base font-normal leading-[1.7] text-white/70">
                  {member.bio}
                </p>

                {member.qualities && member.qualities.length > 0 && (
                  <div className="mt-7 pt-6 border-t border-white/[0.1]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-3">
                      Core Qualities
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {member.qualities.map((quality) => (
                        <span
                          key={quality}
                          className="rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-md"
                        >
                          {quality}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          )

          const imageBlock = (
            <div
              className={`group relative w-full aspect-[4/3] overflow-hidden bg-[#050507] ${
                isImageLeft ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top grayscale-[25%] contrast-[1.06] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/55 via-transparent to-transparent"
                />
                <NoiseLayer opacity={0.16} />
              </motion.div>
            </div>
          )

          return (
            <div key={member.name} className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch">
              {textBlock}
              {imageBlock}
            </div>
          )
        })}
      </div>
    </section>
  )
}
