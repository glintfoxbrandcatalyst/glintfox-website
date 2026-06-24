"use client"
import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Quote } from "lucide-react"
gsap.registerPlugin(ScrollTrigger)
const TESTIMONIALS = [
  {
    quote: "Glintfox completely restructured our paid ads. Our customer acquisition cost dropped by 42% in just two months while ROAS jumped to 5.4x.",
    name: "Marcus Vance",
    role: "CEO, Luma Audio",
  },
  {
    quote: "Their SEO architecture is incredible. We ranked in the top 3 spots for our primary high-intent keywords within four months. High-quality organic leads skyrocketed.",
    name: "Sarah Jenkins",
    role: "VP Marketing, Synergy Analytics",
  },
  {
    quote: "The visual rebranding and conversion optimization of our website was flawless. It felt editorial, loaded instantly, and increased conversion rates by 35%.",
    name: "Elena Rostova",
    role: "Founder, Glow Journal",
  },
  {
    quote: "Extremely professional, agile, and results-oriented. They didn't dump useless marketing reports on us; they built tools that directly grew our top-line revenue.",
    name: "David Chen",
    role: "Operations Director, Vertex Co.",
  },
]
export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        headerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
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
      id="testimonials"
      className="relative w-full py-4 md:py-20 bg-[#FAF9F6]  overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl">
          <Badge variant="accent" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Client Voices. <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              Catalyzed Growth.
            </span>
          </h2>
        </div>
      </div>
      {/* Infinite Testimonial Slider */}
      <div className="w-full py-4 overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap flex gap-4 sm:gap-8 select-none">
          {/* Testimonials Batch 1 */}
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={`t1-${idx}`}
              className="inline-block w-[240px] sm:w-[380px] md:w-[450px] shrink-0 bg-white border border-[#0A0A0A]/10 p-4 sm:p-8 md:p-10 rounded-xl sm:rounded-3xl relative shadow-sm hover:border-[#0A0A0A]/20 transition-colors whitespace-normal"
            >
              <Quote className="w-4 h-4 sm:w-8 sm:h-8 text-[#E38900] absolute top-4 right-4 sm:top-6 sm:right-8 opacity-40" />
              <p className="text-[#0A0A0A]/80 text-[12px] sm:text-base md:text-lg leading-relaxed mb-3 sm:mb-6 font-medium italic font-sans">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-2 sm:gap-4 border-t border-[#0A0A0A]/5 pt-3 sm:pt-4">
                {/* Avatar Placeholder */}
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#0A0A0A] text-[#E38900] flex items-center justify-center font-display font-black text-[9px] sm:text-sm">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-display font-black text-[#0A0A0A] leading-none text-[12px] sm:text-base">
                    {t.name}
                  </h4>
                  <span className="text-[9px] sm:text-xs font-semibold text-[#0A0A0A]/40 mt-1 block">
                    {t.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {/* Testimonials Batch 2 */}
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={`t2-${idx}`}
              className="inline-block w-[240px] sm:w-[380px] md:w-[450px] shrink-0 bg-white border border-[#0A0A0A]/10 p-4 sm:p-8 md:p-10 rounded-xl sm:rounded-3xl relative shadow-sm hover:border-[#0A0A0A]/20 transition-colors whitespace-normal"
            >
              <Quote className="w-4 h-4 sm:w-8 sm:h-8 text-[#E38900] absolute top-4 right-4 sm:top-6 sm:right-8 opacity-40" />
              <p className="text-[#0A0A0A]/80 text-[12px] sm:text-base md:text-lg leading-relaxed mb-3 sm:mb-6 font-medium italic font-sans">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-2 sm:gap-4 border-t border-[#0A0A0A]/5 pt-3 sm:pt-4">
                {/* Avatar Placeholder */}
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#0A0A0A] text-[#E38900] flex items-center justify-center font-display font-black text-[9px] sm:text-sm">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-display font-black text-[#0A0A0A] leading-none text-[12px] sm:text-base">
                    {t.name}
                  </h4>
                  <span className="text-[9px] sm:text-xs font-semibold text-[#0A0A0A]/40 mt-1 block">
                    {t.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
