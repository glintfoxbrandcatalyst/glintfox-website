import React from "react"
import { GrainHeading } from "@/components/ui/GrainHeading"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const STORY = ourStoryContent.sections.storyNarrative

export default function StoryNarrative() {
  return (
    <section className="relative w-full flex flex-col border-b border-white/[0.1] bg-[#040406] overflow-hidden">
      <NoiseLayer opacity={0.14} />

      <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-12 md:px-16 md:py-14 lg:px-20 lg:py-16">
        <div className="relative z-10 mx-auto my-12 sm:my-16 md:my-20 flex max-w-4xl flex-col items-center text-center">
          <p className="mb-5 sm:mb-7 font-display text-xs sm:text-sm md:text-base font-normal tracking-wide text-white/65">
            {STORY.eyebrow}
          </p>

          <div className="w-full">
            <GrainHeading
              as="h2"
              gradient="linear-gradient(125deg, #ffffff 0%, #f1f5f9 28%, #8ea4c2 52%, #e89b63 76%, #d96b38 100%)"
              className="block whitespace-normal px-0 py-1 font-display text-[clamp(1.85rem,5.4vw,4.35rem)] font-medium normal-case leading-[1.08] tracking-[-0.03em] drop-shadow-none"
            >
              {STORY.headline}
            </GrainHeading>
          </div>

          <p className="mt-7 sm:mt-10 max-w-lg font-display text-xs sm:text-sm md:text-[15px] font-normal leading-[1.7] text-white/55">
            {STORY.statement}
          </p>
        </div>
      </div>
    </section>
  )
}
