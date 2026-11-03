"use client"
import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Accordion } from "@/components/ui/accordion"
gsap.registerPlugin(ScrollTrigger)
const WHY_POINTS = [
  {
    title: "Creative that converts",
    content: "We join cinematic creative with hard data, so every video, design and campaign has a clear job to do. We plan each piece around what you want visitors to do next, then check it against the data.",
  },
  {
    title: "One team, no hand-offs",
    content: "Strategy, design, development and video all sit under one roof, so your message stays consistent and nothing gets lost between agencies. You talk to one team that knows your brand from first brief to final delivery.",
  },
  {
    title: "Honest numbers",
    content: "We report the numbers that matter to your business, not ones that only look good. You always know where you stand, what we changed and why, and what we plan to try next, in plain words.",
  },
  {
    title: "Built for your brand",
    content: "We don’t use templates. Every plan starts with your goals, your audience and your market, so the work fits your brand instead of looking like everyone else’s. We start by learning what makes you different. ",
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
      className="relative w-full py-6 md:py-10 bg-[#FAF9F6] px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        {/* Left Column: Sticky Title */}
        <div ref={leftColRef} className="col-span-1 md:col-span-5 md:sticky md:top-32 h-fit">
          <Badge variant="accent" className="mb-4">
            Why Us
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-5xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Why brands <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              choose us to grow.
            </span>
          </h2>
          <p className="mt-6 text-lg text-[#0A0A0A]/70 leading-relaxed font-sans max-w-sm">
            We’re a performance marketing agency in Pakistan that treats every brand as its own story. You get creative that earns attention and data you trust.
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
