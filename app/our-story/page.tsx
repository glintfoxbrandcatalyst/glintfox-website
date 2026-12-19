import type { Metadata } from "next"
import OurStoryExperience from "@/components/our-story/OurStoryExperience"
import ourStoryContent from "@/content/our-story.json"

export const metadata: Metadata = {
  title: "Our Story",
  description: ourStoryContent.metadata.description,
  alternates: {
    canonical: "/our-story",
  },
}

export default function OurStoryPage() {
  return <OurStoryExperience />
}
