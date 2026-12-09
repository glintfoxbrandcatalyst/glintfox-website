import { ContactBanner } from "@/components/ContactBanner"
import DesktopParticles from "./DesktopParticles"
import Hero from "./Hero"
import ServicesStack from "./ServicesStack"
import Testimonials from "./Testimonials"
import { BrandLogos } from "../BrandLogos"

export default function HomeExperience() {
  return (
    <main className="agency-home relative min-h-screen w-full overflow-x-clip selection:bg-[#FFA41B]/30 selection:text-white">
      <DesktopParticles />
      <div aria-hidden="true" className="bg-logo-aura pointer-events-none fixed inset-0 z-[1]" />

      <div className="relative z-10">
        <Hero />
        <ServicesStack />
        <BrandLogos />
        <Testimonials />
        <ContactBanner />
      </div>
    </main>
  )
}
