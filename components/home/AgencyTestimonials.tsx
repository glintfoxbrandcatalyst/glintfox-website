"use client"

import { useEffect, useRef } from "react"
import { Quote } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { CLIENT_TESTIMONIALS } from "../../3d-web/glint fox website/src/data/agencyData"

gsap.registerPlugin(ScrollTrigger)

export default function AgencyTestimonials() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".agency-testimonial-card",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
        }
      )
    }, sectionRef)

    return () => context.revert()
  }, [])

  return (
    <section id="testimonials" ref={sectionRef} className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FFA41B]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FFA41B]">
                Client voices
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold uppercase leading-[0.9] text-white">
              Trusted by <span className="text-gradient-catalyst">ambitious founders.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-right">
            Leaders across hospitality, fine dining, luxury interiors, audio hardware, and SaaS rely
            on GLINTFOX to turn brand motion into measurable momentum.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CLIENT_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="agency-testimonial-card glass-panel flex h-full flex-col justify-between rounded-xl p-6 sm:p-8"
            >
              <div>
                <Quote className="mb-4 h-6 w-6" style={{ color: item.accent }} />
                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <cite className="block text-sm font-bold not-italic text-white">{item.name}</cite>
                  <span className="text-xs text-white/55">{item.role}</span>
                </div>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.accent, boxShadow: `0 0 10px ${item.accent}` }}
                />
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}