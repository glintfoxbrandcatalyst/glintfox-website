"use client"

import React from "react"
import { GRAIN_TEXTURE_URI } from "./NoiseLayer"
import { OurStoryHero } from "./OurStoryHero"

import { StudioTeamSection } from "./StudioTeamSection"
import { ClosingDockSection } from "./ClosingDockSection"
import StoryNarrative from "./StoryNarrative"

export default function OurStoryExperience() {
  return (
    <div className="relative min-h-screen w-full bg-[#050507] text-[#F8FAFC] overflow-x-clip selection:bg-[#EDA100]/30 selection:text-white">
      {/* Global signature ambient aura + tactile noise background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: [
            "radial-gradient(720px circle at 8% 22%, rgba(237, 161, 0, 0.075), transparent 62%)",
            "radial-gradient(760px circle at 92% 60%, rgba(58, 130, 164, 0.085), transparent 64%)",
            "radial-gradient(540px circle at 48% 88%, rgba(215, 1, 69, 0.05), transparent 65%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage: GRAIN_TEXTURE_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
          filter: "contrast(150%)",
        }}
      />

      <main className="relative z-10 w-full">
        <OurStoryHero />
        <StoryNarrative/>
        <StudioTeamSection />
        <ClosingDockSection />
      </main>
    </div>
  )
}
