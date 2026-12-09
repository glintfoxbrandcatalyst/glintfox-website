"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useState } from "react"
import homeContent from "@/content/home.json"
import { ContactBanner } from "@/components/ContactBanner"
import Hero from "./Hero"
import ServicesStack from "./ServicesStack"
import Testimonials from "./Testimonials"
import { BrandLogos } from "../BrandLogos"

const ParticleCanvas = dynamic(
  () => import("./ParticleCanvas"),
  { ssr: false, loading: () => null }
)

const interestOptions =
  homeContent.sections.contactForm.form.fields.find((f) => f.name === "interest")?.options ?? []

export default function HomeExperience() {
  const [interest, setInterest] = useState(interestOptions[0] ?? "")
  const [enableParticles, setEnableParticles] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnableParticles(mq.matches && !reducedMotion.matches)
    update()
    mq.addEventListener("change", update)
    reducedMotion.addEventListener("change", update)
    return () => {
      mq.removeEventListener("change", update)
      reducedMotion.removeEventListener("change", update)
    }
  }, [])

  const handleOpenAudit = useCallback((selectedInterest?: string) => {
    if (selectedInterest) setInterest(selectedInterest)
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [])

  const handleNavigate = useCallback((selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <main className="agency-home relative min-h-screen w-full overflow-x-clip selection:bg-[#FFA41B]/30 selection:text-white">
      {enableParticles && <ParticleCanvas />}
      <div aria-hidden="true" className="bg-logo-aura pointer-events-none fixed inset-0 z-[1]" />

      <div className="relative z-10">
        <Hero onOpenAudit={handleOpenAudit} onNavigate={handleNavigate} />
        <ServicesStack />
        <BrandLogos />
        <Testimonials />
        <ContactBanner interest={interest} onInterestChange={setInterest} />
      </div>
    </main>
  )
}