import type { Metadata } from "next"
import HomeExperience from "@/components/home/HomeExperience"
import homeContent from "@/content/home.json"

export const metadata: Metadata = {
  title: {
    absolute: `${homeContent.metadata.title} | Karachi, Pakistan`,
  },
  description: homeContent.metadata.description,
  alternates: {
    canonical: "/",
  },
}

export default function Home() {
  return (
    <HomeExperience />
  )
}