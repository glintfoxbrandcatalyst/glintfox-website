"use client"
import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Accordion } from "@/components/ui/accordion"
gsap.registerPlugin(ScrollTrigger)
const WHY_POINTS = [
  {
    title: "Data-led decisions",
    content: "Eshown to you. Every creative choice starts with numbers we can show you, so nothing we make is based on guesswork.",
  },
  {
    title: "Fast, because there are no hand-offs",
    content: "One team means your work keeps moving, with no waiting between departments or passing your brief along.",
  },
  {
    title: "Creative that looks like your brand",
    content: "Cinematic work that feels like you, never like a template, and is built from the start to bring you customers.",
  },
  {
    title: "Transparent, honest numbers.",
    content: "You get the real figures, and we explain what each one means for your business in plain language.",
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
      className="relative w-full py-14 md:py-20 bg-background text-foreground px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        {/* Left Column: Sticky Title */}
        <div ref={leftColRef} className="col-span-1 md:col-span-5 md:sticky md:top-32 h-fit">
          <Badge variant="accent" className="mb-4">
            Why Us
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-5xl font-black uppercase text-foreground leading-tight tracking-tight">
            Why brands choose to <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px var(--foreground)" }}>
              work with us.
            </span>
          </h2>
          <p className="mt-6 text-lg text-foreground-secondary leading-relaxed font-sans max-w-sm">
            We keep things simple. You get one team, creative that looks like your brand, and honest numbers, so you always know where your marketing stands and why.
          </p>
        </div>
        {/* Right Column: Accordions */}
        <div className="col-span-1 md:col-span-7">
          <Accordion
            items={WHY_POINTS.map((item) => ({
              title: item.title,
              content: item.content,
            }))}
            className="border-t border-border"
          />
        </div>
      </div>
    </section>
  )
}
