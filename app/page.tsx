import type { Metadata } from "next"
import AgencyExperience from "@/components/home/AgencyExperience"

export const metadata: Metadata = {
  title: "GlintFox | Digital Marketing Agency in Karachi, Pakistan",
  description:
    "GlintFox is one team for SEO, paid ads, web, branding and cinematic video in Karachi. Get a free growth audit and see where to start.",
}

export default function Home() {
  return (
    <AgencyExperience />
  )
}