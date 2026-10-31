"use client"

import React, { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tv, PlayCircle, TrendingUp, BarChart3, ArrowRight, Target, Quote, Sparkles } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const PARALLAX_BLOCKS = [
  {
    title: "High-Converting Digital Video Commercials",
    tag: "PRODUCTION & HOOKS",
    desc: "We engineer thumb-stopping Digital Video Commercials (DVCs) built for the first 3 seconds of attention. Every frame is scripted, paced, and color-graded to maximize view-through rates and brand recall across digital screens.",
    image: "/services/hero/dvcv2.jpg",
    speed: 30
  },
  {
    title: "Multi-Platform Cutdowns & OTT Distribution",
    tag: "OMNICHANNEL SCALE",
    desc: "From 6-second YouTube bumper ads and 15-second vertical reels to 60-second Connected TV (OTT) master spots, we adapt and distribute your DVC assets with precision paid amplification.",
    image: "/services/carousel/dvc-carousel.jpg",
    speed: -40
  }
]

const DOMAINS = [
  {
    title: "YouTube & OTT Ad Strategy",
    desc: "Full-funnel TrueView, non-skippable in-stream, and Connected TV campaign architecture designed for maximum reach and qualified traffic."
  },
  {
    title: "Platform-Specific Ad Cutdowns",
    desc: "Aspect-ratio and pacing adaptations (16:9, 9:16, 1:1) tailored to YouTube, Meta, TikTok, and programmatic video networks."
  },
  {
    title: "Hook & Retention Engineering",
    desc: "Data-backed A/B variants for opening hooks, voiceovers, captions, and end-card CTAs to lower cost-per-view and drive conversions."
  },
  {
    title: "Video SEO & Paid Promotion",
    desc: "Metadata optimization, thumbnail split-testing, and targeted media buying to ensure your commercial dominates post-production."
  }
]

export default function DvcMarketingPage() {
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
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#E38900]/20 selection:text-[#0A0A0A] overflow-x-clip">
      <main className="flex-grow">
        {/* DVC Marketing Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6">
          <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-[#E38900]/10 to-transparent pointer-events-none z-0" />

          <div className="max-w-5xl mx-auto text-center flex flex-col items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="accent" className="mb-6 bg-gradient-to-r from-[#E38900] to-[#CD0140] text-white">
                DVC Marketing & Distribution
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none text-[#0A0A0A] font-anton max-w-4xl"
            >
              Commercials Built <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                To Convert.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-xl font-semibold leading-relaxed"
            >
              YouTube and OTT strategy, video SEO, platform-specific ad cutdowns, and high-ROAS paid video promotion engineered to maximize reach and revenue post-production.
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
                Explore DVC Strategy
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
                  <div
                    data-speed={isEven ? -22 : 22}
                    className={`parallax-item lg:col-span-5 flex flex-col items-start ${isEven ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <Badge variant="outline" className="mb-4 border-[#E38900]/40 text-[#E38900]">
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
                  <div className={`lg:col-span-7 flex justify-center ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div
                      data-speed={block.speed}
                      className="parallax-item w-full aspect-[16/10] rounded-[48px] overflow-hidden bg-neutral-100 border border-black/5 relative shadow-xl"
                    >
                      <img
                        src={block.image}
                        alt={block.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* DVC Capabilities Grid */}
        <section className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-black/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="outline" className="mb-4 border-black/10 text-neutral-600">Capabilities</Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#0A0A0A] leading-tight">
                DVC Growth Engine
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {DOMAINS.map((domain, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-black/5 rounded-[32px] p-8 flex flex-col justify-between hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-[#E38900]" />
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

        {/* DVC Performance Stats */}
        <section className="relative w-full py-20 bg-neutral-950 text-white border-t border-neutral-900">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <TrendingUp className="w-8 h-8 text-[#E38900] mb-4" />
              <span className="font-anton text-5xl font-black text-white tracking-tight">3.8x</span>
              <p className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                Average Return on Video Ad Spend
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <PlayCircle className="w-8 h-8 text-[#CD0140] mb-4" />
              <span className="font-anton text-5xl font-black text-white tracking-tight">68%</span>
              <p className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                Average 3-Second Hook Retention Rate
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <BarChart3 className="w-8 h-8 text-[#FA95F0] mb-4" />
              <span className="font-anton text-5xl font-black text-white tracking-tight">-42%</span>
              <p className="mt-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                Reduction in Cost Per Completed View
              </p>
            </div>
          </div>
        </section>

        {/* Editorial Quote Block */}
        <section className="relative w-full py-24 bg-white border-t border-black/5 px-6">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
            <Quote className="w-10 h-10 text-[#E38900] opacity-40 mb-6" />
            <p className="font-display font-black text-lg md:text-2xl uppercase tracking-wide text-[#0A0A0A] leading-relaxed">
              "A great commercial without distribution is a hidden masterpiece. We pair cinema-grade DVC production with ruthless media buying to turn views into revenue."
            </p>
            <span className="text-[10px] font-bold tracking-widest text-[#0A0A0A]/40 uppercase mt-4 font-sans">
              Glintfox Performance & Video Division
            </span>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative w-full py-28 md:py-40 bg-[#FAF9F6] border-t border-black/5 text-center px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-[#E38900]/10 to-[#CD0140]/5 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#E38900] to-[#CD0140] flex items-center justify-center shadow-lg hover:scale-105 transition-transform mb-8">
              <Tv className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] tracking-tight leading-none font-anton">
              Ready to launch your next DVC?
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-md font-semibold leading-relaxed">
              Scale your brand across YouTube, OTT, and paid social feeds with high-converting digital video commercials.
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Launch DVC Campaign <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

