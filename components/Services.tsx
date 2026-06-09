"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const SERVICES_DATA = [
  {
    id: "brand-design",
    title: "Brand & Design",
    tag: "STRATEGY",
    image: "/images/strategy.png",
  },
  {
    id: "web-experience",
    title: "Web Experience",
    tag: "DESIGN",
    image: "/images/strategy.png",
  },
  {
    id: "seo-architecture",
    title: "SEO Architecture",
    tag: "SEARCH",
    image: "/images/seo.png",
  },
  {
    id: "paid-ads",
    title: "High-ROAS Paid Ads",
    tag: "ACQUISITION",
    image: "/images/ads.png",
  },
  {
    id: "ai-logic",
    title: "AI Chatbots & Logic",
    tag: "LOGIC",
    image: "/images/ai.png",
  },
  {
    id: "conversion-opt",
    title: "Conversion Optimization",
    tag: "VELOCITY",
    image: "/images/ads.png",
  },
  {
    id: "social-amplification",
    title: "Social Amplification",
    tag: "CREATIVE",
    image: "/images/ai.png",
  },
  {
    id: "geo-search",
    title: "Generative Optimization",
    tag: "SEARCH",
    image: "/images/seo.png",
  },
  {
    id: "video-production",
    title: "Video Production",
    tag: "CINEMA",
    image: "/images/strategy.png",
  },
]

export function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const renderServiceText = (id: string, label: string) => {
    const srv = SERVICES_DATA.find((s) => s.id === id)
    if (!srv) return null

    const isHovered = hoveredId === id
    const idx = SERVICES_DATA.findIndex((s) => s.id === id)
    const isImageLeft = idx !== -1 && idx % 2 !== 0

    return (
      <div 
        className={`flex items-center ${isImageLeft ? "flex-row-reverse" : "flex-row"}`}
        onMouseEnter={() => setHoveredId(id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        <span 
          className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#0A0A0A] hover:text-[#6366f1] transition-colors duration-300 cursor-pointer select-none"
          style={isHovered ? { color: "#6366f1" } : {}}
        >
          {label}
        </span>
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{
            width: isHovered ? "140px" : 0,
            opacity: isHovered ? 1 : 0,
            marginRight: isHovered ? 12 : 0,
            marginLeft: isHovered ? 12 : 0,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="h-10 sm:h-14 md:h-16 overflow-hidden flex-shrink-0 flex items-center justify-center"
        >
          <motion.div
            animate={{
              scale: isHovered ? 1 : 0.6,
              rotate: isHovered ? (isImageLeft ? 4 : -4) : 0,
            }}
            transition={{ duration: 0.3 }}
            className="w-[140px] h-full overflow-hidden rounded-xl sm:rounded-2xl border border-black/10 shadow-md flex-shrink-0 bg-neutral-900"
          >
            <img src={srv.image} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>
      </div>
    )
  }

  const renderParenthesisTag = (tag: string) => {
    return (
      <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider text-black/35 font-sans px-1 select-none self-center">
        ({tag})
      </span>
    )
  }

  return (
    <section
      id="services"
      className="relative w-full py-24 md:py-36 bg-[#FAF9F6] overflow-hidden px-4 sm:px-6 md:px-12 border-t border-black/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Header Block */}
        <div className="max-w-3xl text-center mb-16 md:mb-24 flex flex-col items-center">
          <Badge variant="accent" className="mb-4">
            Services
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
            Engineered to Scale. <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
              Built to Dominate.
            </span>
          </h2>
          <p className="mt-6 text-base md:text-lg text-[#0A0A0A]/70 leading-relaxed font-sans max-w-xl">
            We don't deal in impressions. We build data-backed growth frameworks that drive customer
            acquisitions, repeat sales, and market authority.
          </p>
        </div>

        {/* Kinetic Typographic Stack */}
        <div className="w-full flex flex-col gap-4 md:gap-6 items-center">
          {/* Row 1 */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("STRATEGY")}
            {renderServiceText("brand-design", "Brand & Design")}
            {renderServiceText("web-experience", "Web Experience")}
            {renderParenthesisTag("DESIGN")}
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("SEARCH")}
            {renderServiceText("seo-architecture", "SEO Architecture")}
            {renderServiceText("paid-ads", "High-ROAS Paid Ads")}
            {renderParenthesisTag("ACQUISITION")}
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("LOGIC")}
            {renderServiceText("ai-logic", "AI Chatbots & Logic")}
            {renderServiceText("conversion-opt", "Conversion Optimization")}
            {renderParenthesisTag("VELOCITY")}
          </div>

          {/* Row 4 */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("CREATIVE")}
            {renderServiceText("social-amplification", "Social Amplification")}
            {renderServiceText("geo-search", "Generative Optimization")}
            {renderParenthesisTag("SEARCH")}
          </div>

          {/* Row 5 */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 w-full max-w-6xl">
            {renderParenthesisTag("CINEMA")}
            {renderServiceText("video-production", "Video Production")}
            {renderParenthesisTag("GLOBAL")}
          </div>
        </div>
      </div>
    </section>
  )
}
