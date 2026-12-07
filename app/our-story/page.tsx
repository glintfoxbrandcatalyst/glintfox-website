import type { Metadata } from "next"
import OurStoryExperience from "@/components/our-story/OurStoryExperience"
import ourStoryContent from "@/content/our-story.json"

export const metadata: Metadata = {
  title: ourStoryContent.metadata.title,
  description: ourStoryContent.metadata.description,
}

export default function OurStoryPage() {
  return <OurStoryExperience />
}
