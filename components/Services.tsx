"use client"
import React, { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Search, TrendingUp, Share2, Compass, ArrowUpRight } from "lucide-react"
gsap.registerPlugin(ScrollTrigger)
const SERVICES = [
  {
    icon: Search,
    title: "SEO Architecture",
    tag: "Visibility",
    desc: "Dominating search engines with custom indexing strategies, semantic optimizations, and highly engineered authority building campaigns.",
    bullets: ["Technical Auditing", "Semantic Clustering", "Backlink Acquisition"],
    gridClass: "md:col-span-2 lg:col-span-1",
  },
  {
    icon: TrendingUp,
    title: "High-ROAS Paid Ads",
    tag: "Acquisition",
    desc: "Data-driven advertising across Search, Social, and Display channels built for maximum capital efficiency and scaling velocity.",
    bullets: ["Performance Max Setup", "Dynamic Retargeting", "Ad Copy A/B Testing"],
    gridClass: "md:col-span-2 lg:col-span-2 lg:translate-y-8",
  },
  {
    icon: Share2,
    title: "Social Amplification",
    tag: "Retention",
    desc: "Kinetic brand storytelling and organic growth campaigns designed to turn passive audiences into loyal brand evangelists.",
    bullets: ["Content Calendar Strategy", "Creator Integrations", "Community Moderation"],
    gridClass: "md:col-span-2 lg:col-span-2",
  },
  {
    icon: Compass,
    title: "Web & Brand Strategy",
    tag: "Design",
    desc: "High-performance websites and editorial visual identity systems engineered to make a premium first impression that converts.",
    bullets: ["React/Next.js Dev", "Visual Design Language", "Conversion Architecture"],
    gridClass: "md:col-span-2 lg:col-span-1 lg:translate-y-8",
  },
]
export function Services() {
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
      id="services"
      className="relative w-full py-24 md:py-36 bg-[#FAF9F6] overflow-hidden px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div ref={headerRef} className="max-w-3xl mb-16 md:mb-24">
          <Badge variant="accent" className="mb-4">
            Services
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Engineered to Scale. <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              Built to Dominate.
            </span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-[#0A0A0A]/70 leading-relaxed font-sans max-w-xl">
            We don't deal in impressions. We build data-backed growth frameworks that drive customer
            acquisitions, repeat sales, and market authority.
          </p>
        </div>
        {/* Asymmetric Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-8 lg:pb-16">
          {SERVICES.map((srv, idx) => {
            const IconComponent = srv.icon
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`${srv.gridClass} group relative flex flex-col justify-between bg-white border border-[#0A0A0A]/10 p-8 md:p-10 rounded-3xl overflow-hidden hover:border-[#0A0A0A]/20 transition-colors shadow-sm`}
              >
                {/* Accent Slide-in Underline */}
                <span className="absolute bottom-0 left-0 h-1.5 bg-[#C8FF00] w-0 group-hover:w-full transition-all duration-500 ease-out" />
                <div>
                  {/* Icon & Tag */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] flex items-center justify-center text-[#FAF9F6] group-hover:bg-[#C8FF00] group-hover:text-[#0A0A0A] transition-colors duration-300">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className="flex items-center justify-center"
                      >
                        <IconComponent className="w-6 h-6" />
                      </motion.div>
                    </div>
                    <Badge variant="outline">{srv.tag}</Badge>
                  </div>
                  {/* Title & Desc */}
                  <h3 className="font-display text-2xl font-black uppercase text-[#0A0A0A] mb-4">
                    {srv.title}
                  </h3>
                  <p className="text-[#0A0A0A]/75 text-base leading-relaxed mb-6 font-sans">
                    {srv.desc}
                  </p>
                </div>
                {/* Bullets List */}
                <div>
                  <ul className="flex flex-col gap-2.5 mb-8 border-t border-[#0A0A0A]/5 pt-6">
                    {srv.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Call to Action */}
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0A0A0A] group-hover:text-[#C8FF00] transition-colors cursor-pointer mt-auto">
                    <span>Explore details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
