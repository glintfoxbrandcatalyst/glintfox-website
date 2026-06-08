"use client"
import React, { useEffect, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"
gsap.registerPlugin(ScrollTrigger)
const PROJECTS = [
  {
    image: "/images/apex.png",
    title: "Apex Audio Experience",
    category: "Brand & Package Design",
    year: "2025",
    gridClass: "col-span-1 lg:col-span-2",
  },
  {
    image: "/images/vertex.png",
    title: "Vertex Synergy Platform",
    category: "Conversion Design",
    year: "2025",
    gridClass: "col-span-1 lg:col-span-1",
  },
  {
    image: "/images/nova.png",
    title: "Nova Editorial Glow",
    category: "Social & Brand Campaign",
    year: "2026",
    gridClass: "col-span-1 lg:col-span-3",
  },
]
export function FeaturedWork() {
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
      id="work"
      className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-[#0A0A0A]/5 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-16 md:mb-24">
          <Badge variant="accent" className="mb-4">
            Case Studies
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Selected Work. <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              Measurable Success.
            </span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-[#0A0A0A]/70 leading-relaxed font-sans max-w-xl">
            We partner with ambitious founders to launch, rebuild, and optimize digital channels that
            substantially multiply sales and traffic.
          </p>
        </div>
        {/* Magazine Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {PROJECTS.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`${proj.gridClass} group relative rounded-3xl overflow-hidden bg-[#FAF9F6] border border-[#0A0A0A]/10 cursor-pointer shadow-sm`}
            >
              {/* Image Box */}
              <div className="relative w-full aspect-[4/3] lg:aspect-video overflow-hidden">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority={idx === 0}
                />
                {/* Dark Hover Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-[#0A0A0A]/40 flex items-center justify-center backdrop-blur-xs"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-16 h-16 rounded-full bg-[#C8FF00] flex items-center justify-center text-[#0A0A0A] shadow-xl"
                  >
                    <ArrowUpRight className="w-8 h-8" />
                  </motion.div>
                </motion.div>
              </div>
              {/* Card Meta Content */}
              <div className="p-6 md:p-8 bg-white border-t border-[#0A0A0A]/5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{proj.category}</Badge>
                    <span className="text-xs font-bold text-[#0A0A0A]/40">{proj.year}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-black uppercase text-[#0A0A0A]">
                    {proj.title}
                  </h3>
                </div>
                
                <div className="w-10 h-10 rounded-full border border-[#0A0A0A]/10 flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-[#C8FF00] transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
