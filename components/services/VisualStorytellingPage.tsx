"use client"

import React, { useEffect, useRef } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, Film, Compass, Heart, ArrowRight, BookOpen, Quote } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const PARALLAX_BLOCKS = [
  {
    title: "Cinematic Visual Essays",
    tag: "NARRATIVE",
    desc: "We weave brand stories into short, narrative-driven visual essays. We focus on natural lighting, raw human interactions, and authentic dialogue structures.",
    image: "/images/team_story.png",
    speed: 30
  },
  {
    title: "AI-Enhanced Virtual Realism",
    tag: "NEXT-GEN",
    desc: "Blending high-end camera footage with dynamic AI generative elements to create surreal dreamscapes that convey abstract emotions and vision guidelines.",
    image: "/images/ai.png",
    speed: -40
  }
]

const DOMAINS = [
  { title: "Story Architecture", desc: "Developing foundational scripts, defining visual tone, and identifying audience emotional triggers." },
  { title: "Executive Storytelling", desc: "Positioning leadership team narratives to align with recruitment, PR, and investor goals." },
  { title: "Spatial Narratives", desc: "Designing visual layouts for physical offices, pop-ups, and live event experiences." },
  { title: "Social Storylines", desc: "Serialized visual content frameworks that keep audiences returning week after week." }
]

export default function VisualStorytellingPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".parallax-item")
      items.forEach((item: any) => {
        const speed = parseFloat(item.dataset.speed || "20")
        gsap.fromTo(item,
          { y: speed },
          {
            y: -speed,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              scrub: true,
              start: "top bottom",
              end: "bottom top",
              invalidateOnRefresh: true
            }
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#7C0170]/20 selection:text-[#0A0A0A] overflow-x-clip">
      <Navbar />

      <main className="flex-grow pt-16 md:pt-20">
        {/* Storybook soft text reveal Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6">
          <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-[#7C0170]/5 to-transparent pointer-events-none z-0" />

          <div className="max-w-5xl mx-auto text-center flex flex-col items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="accent" className="mb-6 bg-gradient-to-r from-[#FA95F0] to-[#7C0170] text-white">
                Creative Narrative
              </Badge>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none text-[#0A0A0A] font-anton max-w-4xl"
            >
              Engage Minds. <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                Shape Belief.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-xl font-semibold leading-relaxed"
            >
              We craft character-led visual campaigns that connect with human emotions, transcend algorithmic changes, and build lifelong customer affinity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10"
            >
              <Button 
                variant="primary"
                className="bg-[#0A0A0A] text-white hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => document.getElementById("parallax-section")?.scrollIntoView({ behavior: "smooth" })}
              >
                Discover Narratives
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Alternating Parallax Images (GSAP ScrollTrigger) */}
        <section id="parallax-section" className="relative w-full py-24 md:py-36 bg-white border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-24 md:gap-36">
            {PARALLAX_BLOCKS.map((block, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div 
                  key={idx}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                >
                  {/* Text panel */}
                  <div className={`lg:col-span-5 flex flex-col items-start ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}>
                    <Badge variant="outline" className="mb-4 border-[#7C0170]/30 text-[#7C0170]">
                      {block.tag}
                    </Badge>
                    <h3 className="text-3xl md:text-4xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
                      {block.title}
                    </h3>
                    <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 leading-relaxed font-sans font-semibold">
                      {block.desc}
                    </p>
                  </div>

                  {/* Parallax Image Block */}
                  <div className={`lg:col-span-7 flex justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}>
                    <div 
                      data-speed={block.speed}
                      className="parallax-item w-full aspect-[16/10] rounded-[48px] overflow-hidden bg-neutral-100 border border-black/5 relative shadow-xl"
                    >
                      <img 
                        src={block.image} 
                        alt="" 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Fluid Grid Breakdown */}
        <section className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="outline" className="mb-4 border-black/10 text-neutral-600">Domains</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#0A0A0A] leading-tight">
                Narrative Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {DOMAINS.map((domain, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-black/5 rounded-[32px] p-8 flex flex-col justify-between hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-[#7C0170]" />
                    <h3 className="font-display font-black text-sm uppercase text-[#0A0A0A] tracking-wider">
                      {domain.title}
                    </h3>
                  </div>
                  <p className="text-[#0A0A0A]/60 text-xs sm:text-sm font-sans leading-relaxed font-semibold">
                    {domain.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Soft Storytelling Stats */}
        <section className="relative w-full py-20 bg-neutral-950 text-white border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <BookOpen className="w-8 h-8 text-[#FA95F0] mb-4" />
              <span className="font-anton text-5xl font-black text-white tracking-tight">4.2x</span>
              <p className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                Average retention rate increase
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <Heart className="w-8 h-8 text-[#CD0140] mb-4" />
              <span className="font-anton text-5xl font-black text-white tracking-tight">100%</span>
              <p className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                Character-first original story scripts
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <Compass className="w-8 h-8 text-[#00BAF5] mb-4" />
              <span className="font-anton text-5xl font-black text-white tracking-tight">8.8x</span>
              <p className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                Audience emotional affinity scale
              </p>
            </div>
          </div>
        </section>

        {/* Editorial Story Quote Block */}
        <section className="relative w-full py-24 bg-white border-t border-black/5 px-6">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
            <Quote className="w-10 h-10 text-[#7C0170] opacity-40 mb-6" />
            <p className="font-display font-black text-lg md:text-2xl uppercase tracking-wide text-[#0A0A0A] leading-relaxed">
              "Those who tell the stories rule the world. We don't build brand templates; we build brand mythologies that command market share."
            </p>
            <span className="text-[10px] font-bold tracking-widest text-[#0A0A0A]/40 uppercase mt-4 font-sans">
              Glintfox Creative Directorate
            </span>
          </div>
        </section>

        {/* Circular Organic CTA shape trigger */}
        <section className="relative w-full py-28 md:py-40 bg-[#FAF9F6] border-t border-black/5 text-center px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-[#FA95F0]/10 to-[#7C0170]/5 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            {/* Round shape button trigger wrapper */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#FA95F0] to-[#7C0170] flex items-center justify-center shadow-lg hover:scale-105 transition-transform mb-8 animate-pulse">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] tracking-tight leading-none font-anton">
              Ready to write your narrative?
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-md font-semibold leading-relaxed">
              Partner with our award-winning narrative directors. We design stories that command visual and cultural attention.
            </p>
            <div className="mt-10">
              <Button 
                variant="primary" 
                className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Initiate Story Brief <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
