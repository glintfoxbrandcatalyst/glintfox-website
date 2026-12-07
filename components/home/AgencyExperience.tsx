"use client"

import dynamic from "next/dynamic"
import { useCallback, useState } from "react"
import homeContent from "@/content/home.json"
import { ContactBanner } from "@/components/ContactBanner"
import AgencyHero from "./AgencyHero"
import AgencyServicesStack from "./AgencyServicesStack"
import AgencyTestimonials from "./AgencyTestimonials"
import { BrandLogos } from "../BrandLogos"
import { BrandLogosColored } from "../BrandLogosColored"

const ParticleCanvas = dynamic(
  () => import("./ParticleCanvas"),
  { ssr: false, loading: () => null }
)

const interestOptions =
  homeContent.sections.contactForm.form.fields.find((f) => f.name === "interest")?.options ?? []

export default function AgencyExperience() {
  const [interest, setInterest] = useState(interestOptions[0] ?? "")

  const handleOpenAudit = useCallback((selectedInterest?: string) => {
    if (selectedInterest) setInterest(selectedInterest)
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [])

  const handleNavigate = useCallback((selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <main className="agency-home relative min-h-screen w-full overflow-x-clip selection:bg-[#FFA41B]/30 selection:text-white">
      <ParticleCanvas />
      <div aria-hidden="true" className="bg-logo-aura pointer-events-none fixed inset-0 z-[1]" />

      <div className="relative z-10">
        <AgencyHero onOpenAudit={handleOpenAudit} onNavigate={handleNavigate} />
        <AgencyServicesStack />
         <BrandLogos/>
        <AgencyTestimonials />
        <ContactBanner interest={interest} onInterestChange={setInterest} />
      </div>
    </main>
  )
}