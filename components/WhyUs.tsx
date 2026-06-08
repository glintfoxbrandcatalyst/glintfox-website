"use client"
import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Accordion } from "@/components/ui/accordion"
gsap.registerPlugin(ScrollTrigger)
const WHY_POINTS = [
  {
    title: "Data-First Growth Architecture",
    content: "We don't rely on gut feelings or generic guides. Every campaign, content strategy, and UX path is designed around granular conversion data, audience intent metrics, and search intelligence.",
  },
  {
    title: "Frictionless Speed & Agility",
    content: "The digital market shifts weekly. Our team operates in agile sprints, shipping landing pages, launch strategies, and optimization tests in days rather than quarters. We outpace your competitors.",
  },
  {
    title: "Uncompromising Creative Execution",
    content: "A conversion rate is only as good as the brand perception behind it. We combine raw technical efficiency with premium, high-end editorial aesthetics to build brand equity that justifies higher prices.",
  },
  {
    title: "Radical Transparency & Integrations",
    content: "Say goodbye to vague monthly PDFs. You get full access to live Looker Studio dashboard performance, Slack channels with your lead growth architects, and fully documented workflows.",
  },
]
export function WhyUs() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal left side header
      gsap.fromTo(
        leftColRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])
  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-[#0A0A0A]/5 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        {/* Left Column: Sticky Title */}
        <div ref={leftColRef} className="col-span-1 md:col-span-5 md:sticky md:top-32 h-fit">
          <Badge variant="accent" className="mb-4">
            Why Us
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Our Edge. <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              Your Catalyst.
            </span>
          </h2>
          <p className="mt-6 text-lg text-[#0A0A0A]/70 leading-relaxed font-sans max-w-sm">
            We operate as an extension of your growth team, taking complete ownership of your search
            visibility, content engagement, and digital acquisition channels.
          </p>
        </div>
        {/* Right Column: Accordions */}
        <div className="col-span-1 md:col-span-7">
          <Accordion
            items={WHY_POINTS.map((item) => ({
              title: item.title,
              content: item.content,
            }))}
            className="border-t border-[#0A0A0A]/10"
          />
        </div>
      </div>
    </section>
  )
}
