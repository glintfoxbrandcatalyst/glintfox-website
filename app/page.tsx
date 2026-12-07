import type { Metadata } from "next"
import AgencyExperience from "@/components/home/AgencyExperience"
import homeContent from "@/content/home.json"

export const metadata: Metadata = {
  title: homeContent.metadata.title,
  description: homeContent.metadata.description,
}

export default function Home() {
  return (
    <AgencyExperience />
  )
}