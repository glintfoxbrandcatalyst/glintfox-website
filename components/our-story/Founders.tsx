import React from "react"
import Image from "next/image"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const FOUNDERS_DATA = ourStoryContent.sections.studioAndTeam
const TEAM = FOUNDERS_DATA.team
const TOGETHER = FOUNDERS_DATA.together

export function Founders() {
  return (
    <section
      data-no-scroll-parallax
      className="relative w-full border-b border-white/[0.1] bg-[#050507] text-white overflow-hidden"
    >
      {/* Section Intro Header */}
      <div className="relative border-b border-white/[0.08] px-6 py-16 sm:px-12 sm:py-20 md:px-16 md:py-24 text-center">
        <NoiseLayer opacity={0.14} />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#6ec2e8]/80">
            {FOUNDERS_DATA.eyebrow}
          </p>
          <GrainHeading
            as="h2"
            gradient="linear-gradient(125deg, #ffffff 0%, #f1f5f9 32%, #8ea4c2 60%, #eda100 100%)"
            className="block whitespace-normal text-balance px-0 py-1 font-display text-[clamp(2.1rem,5.4vw,4.4rem)] font-semibold normal-case leading-[1.06] tracking-[-0.03em] drop-shadow-none"
          >
            {FOUNDERS_DATA.heading}
          </GrainHeading>
          <p className="mt-5 mx-auto max-w-2xl text-balance font-display text-sm sm:text-base md:text-lg font-normal leading-[1.7] text-white/65">
            {FOUNDERS_DATA.description}
          </p>
        </div>
      </div>

      {/* Alternating Founder Split Rows */}
      <div className="w-full divide-y divide-white/[0.08]">
        {TEAM.map((member, idx) => {
          const isImageLeft = idx % 2 === 1
          const accentColor = idx % 2 === 0 ? "#EDA100" : "#6ec2e8"

          const textBlock = (
            <div
              className={`relative overflow-hidden flex flex-col justify-center px-8 py-12 sm:px-14 sm:py-14 lg:px-16 xl:px-20 lg:py-14 bg-white/[0.02] md:backdrop-blur-xl ${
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

              <div className="relative z-10 max-w-lg">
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

                <p className="mt-5 font-display text-sm sm:text-base font-normal leading-[1.75] text-white/75">
                  {member.bio}
                </p>

                {member.quote && (
                  <figure
                    className="mt-8 border-l-2 pl-5 py-1"
                    style={{ borderColor: accentColor }}
                  >
                    <blockquote className="font-display text-sm sm:text-base italic leading-[1.7] text-white/90">
                      &ldquo;{member.quote}&rdquo;
                    </blockquote>
                    <figcaption
                      className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: accentColor }}
                    >
                      {member.quoteAttribution}
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          )

          const imageBlock = (
            <div
              className={`group relative w-full aspect-[4/3] overflow-hidden bg-[#050507] ${
                isImageLeft ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <div className="relative w-full h-full">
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
              </div>
            </div>
          )

          return (
            <div
              key={member.name}
              className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch"
            >
              {textBlock}
              {imageBlock}
            </div>
          )
        })}
      </div>

      {/* Together Band */}
      <div className="relative border-t border-white/[0.08] bg-[#040406] px-6 py-20 sm:px-12 sm:py-24 md:px-16 md:py-28 text-center">
        <NoiseLayer opacity={0.14} />
        <div className="relative z-10 mx-auto max-w-4xl flex flex-col items-center">
          <div className="mb-6 flex items-center gap-3.5">
            <span className="h-px w-10 bg-white/20" aria-hidden="true" />
            <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#eda100]">
              {TOGETHER.label}
            </span>
            <span className="h-px w-10 bg-white/20" aria-hidden="true" />
          </div>

          <blockquote className="text-balance font-display text-[clamp(1.45rem,3.4vw,2.75rem)] font-semibold leading-[1.28] tracking-[-0.025em] text-white/95">
            &ldquo;{TOGETHER.statement}&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  )
}
