import React from "react"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const STORY = ourStoryContent.sections.storyNarrative

export default function StoryNarrative() {
  return (
    <section
      data-no-scroll-parallax
      className="relative w-full flex flex-col border-b border-white/[0.1] bg-[#040406] overflow-hidden"
    >
      <NoiseLayer opacity={0.14} />

      <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 py-14 sm:px-12 sm:py-20 md:px-16 md:py-24 lg:px-20 lg:py-28">
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          <p className="mb-6 sm:mb-8 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white">
            {STORY.eyebrow}
          </p>

          <div className="w-full">
            <GrainHeading
              as="h2"
              gradient="linear-gradient(125deg, #ffffff 0%, #f1f5f9 28%, #8ea4c2 54%, #e89b63 78%, #d96b38 100%)"
              className="block whitespace-normal text-balance px-0 py-1 font-display text-[clamp(2.2rem,5.8vw,4.9rem)] font-semibold normal-case leading-[1.06] tracking-[-0.032em] drop-shadow-none"
            >
              <span className="block">{STORY.headlineLine1}</span>
              <span className="block mt-1.5">{STORY.headlineLine2}</span>
            </GrainHeading>
          </div>

          <div
            aria-hidden="true"
            className="my-8 sm:my-10 h-px w-14 "
          />

          <p className="max-w-2xl text-balance font-display text-base sm:text-lg md:text-[22px] font-medium leading-[1.6] tracking-[-0.01em] text-white/75">
            What if creativity could{" "}
            <span className="text-[#e89b63]">challenge conventions</span>,{" "}
            <span className="text-[#6ec2e8]">shift perspectives</span>, and give
            brands a reason to{" "}
            <span className="text-white">stand apart</span>
            <span className="text-[#e89b63] font-bold">?</span>
          </p>

          <p className="mt-4 sm:mt-5 max-w-xl text-balance font-display text-sm sm:text-base md:text-[17px] font-normal leading-[1.75] text-white/55">
            That question became an{" "}
            <span className="text-[#eda100] font-medium">ambition</span>. An
            ambition to build something{" "}
            <span className="text-white/90">beyond the ordinary</span>.
          </p>

          <p className="mt-7 sm:mt-9 font-display text-base sm:text-lg md:text-xl font-semibold tracking-[-0.015em] text-white">
            {STORY.closingPrefix}
            <span className="text-[#e89b63]">{STORY.closingBrand}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
