import type { Metadata } from "next"
import OurStoryExperience from "@/components/our-story/OurStoryExperience"

export const metadata: Metadata = {
  title: "Our Story | GlintFox Brand Catalyst",
  description:
    "An independent creative and growth studio in Karachi. Meet the team merging cinema-grade brand worlds with data-driven performance architecture.",
}

export default function OurStoryPage() {
  return <OurStoryExperience />
}
