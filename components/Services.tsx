"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const HOVER_IMAGE_WIDTH = 140 // in pixels (adjustable)
const HOVER_IMAGE_GAP = 12    // gap between image and hovered text in pixels (adjustable)

const SERVICES_DATA = [
  {
    id: "brand-design",
    title: "Brand & Design",
    tag: "STRATEGY",
    image: "/images/strategy.png",
    hoverTitle: "Create Identity",
    gradient: "from-[#FA95F0] to-[#7C0170]",
    hoverColor: "#7C0170",
  },
  {
    id: "web-experience",
    title: "Web Experience",
    tag: "DESIGN",
    image: "/images/strategy.png",
    hoverTitle: "Scale Digital",
    gradient: "from-[#7CA4FF] to-[#012874]",
    hoverColor: "#012874",
  },
  {
    id: "seo-architecture",
    title: "SEO Architecture",
    tag: "SEARCH",
    image: "/images/seo.png",
    hoverTitle: "Dominate Search",
    gradient: "from-[#99E4FF] to-[#00BAF5]",
    hoverColor: "#00BAF5",
  },
  {
    id: "paid-ads",
    title: "High-ROAS Paid Ads",
    tag: "ACQUISITION",
    image: "/images/ads.png",
    hoverTitle: "Maximize ROAS",
    gradient: "from-[#FFA6C1] to-[#CD0140]",
    hoverColor: "#CD0140",
  },
  {
    id: "ai-logic",
    title: "AI Chatbots & Logic",
    tag: "LOGIC",
    image: "/images/ai.png",
    hoverTitle: "Automate Flows",
    gradient: "from-[#FFCE7A] to-[#E38900]",
    hoverColor: "#E38900",
  },
  {
    id: "conversion-opt",
    title: "Conversion Optimization",
    tag: "VELOCITY",
    image: "/images/ads.png",
    hoverTitle: "Multiply Sales",
    gradient: "from-[#FFA6C1] to-[#CD0140]",
    hoverColor: "#CD0140",
  },
  {
    id: "social-amplification",
    title: "Social Amplification",
    tag: "CREATIVE",
    image: "/images/ai.png",
    hoverTitle: "Go Viral Now",
    gradient: "from-[#FA95F0] to-[#7C0170]",
    hoverColor: "#7C0170",
  },
  {
    id: "geo-search",
    title: "Generative Optimization",
    tag: "SEARCH",
    image: "/images/seo.png",
    hoverTitle: "Future Proof",
    gradient: "from-[#99E4FF] to-[#00BAF5]",
    hoverColor: "#00BAF5",
  },
  {
    id: "video-production",
    title: "Video Production",
    tag: "CINEMA",
    image: "/images/strategy.png",
    hoverTitle: "Tell Stories",
    gradient: "from-[#FFCE7A] to-[#E38900]",
    hoverColor: "#E38900",
  },
]

export function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setHoveredId(id)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    timeoutRef.current = setTimeout(() => {
      setHoveredId(null)
    }, 100)
  }

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const renderServiceText = (id: string, label: string) => {
    const srv = SERVICES_DATA.find((s) => s.id === id)
    if (!srv) return null

    const isHovered = hoveredId === id
    const idx = SERVICES_DATA.findIndex((s) => s.id === id)
    const isImageLeft = idx !== -1 && idx % 2 === 0

    return (
      <div 
        className={`relative flex items-center ${isHovered ? "z-20" : "z-0"}`}
        onMouseEnter={() => handleMouseEnter(id)}
        onMouseLeave={handleMouseLeave}
      >
        <motion.span
          layout
          className="font-anton text-xl sm:text-2xl md:text-3xl lg:text-5xl font-black uppercase tracking-wide cursor-pointer select-none inline-flex items-center justify-center overflow-hidden h-8 sm:h-10 md:h-12 antialiased whitespace-nowrap"
          animate={{
            color: isHovered ? (srv.hoverColor || "#00BAF5") : "#0A0A0A",
            scale: isHovered ? 1.02 : 1
          }}
          transition={{
            color: { duration: 0.3 },
            scale: { duration: 0.3 },
            layout: { duration: 0.35, ease: [0.33, 1, 0.68, 1] }
          }}
        >

          <AnimatePresence mode="popLayout" initial={false}>
            {isHovered ? (
              <motion.span
                key="hovered"
                initial={{ y: 30, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
                }}
                exit={{
                  y: 30,
                  opacity: 0,
                  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
                }}
                className={`flex items-center justify-center h-full antialiased whitespace-nowrap bg-gradient-to-b ${srv.gradient || "from-[#FA95F0] to-[#7C0170]"} bg-clip-text text-transparent font-black ${
                  isImageLeft ? "pl-0 sm:pl-[152px]" : "pr-0 sm:pr-[152px]"
                }`}
              >
                {srv.hoverTitle || label}
              </motion.span>
            ) : (
              <motion.span
                key="normal"
                initial={{ y: -30, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.35, ease: [0.33, 1, 0.68, 1] }
                }}
                exit={{
                  y: -30,
                  opacity: 0,
                  transition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] }
                }}
                className="flex items-center justify-center h-full antialiased whitespace-nowrap text-inherit font-black"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>

        <motion.div
          initial={{ scale: 0, opacity: 0, y: "-50%", rotate: 0 }}
          animate={{
            scale: isHovered ? 1 : 0,
            opacity: isHovered ? 1 : 0,
            rotate: isHovered ? (isImageLeft ? -6 : 6) : 0,
            y: "-50%"
          }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 22,
          }}
          className="absolute pointer-events-none z-10 rounded-xl overflow-hidden border border-black/10 shadow-xl bg-neutral-900 top-1/2 hidden sm:block"
          style={{
            width: `${HOVER_IMAGE_WIDTH}px`,
            height: "90px",
            left: isImageLeft ? "0px" : "auto",
            right: isImageLeft ? "auto" : "0px",
          }}
        >
          <img
            src={srv.image}
            alt=""
            className="w-full h-full object-cover transition-all duration-500 ease-out"
            style={{
              filter: isHovered ? "grayscale(0%) contrast(100%)" : "grayscale(30%) contrast(90%)",
            }}
          />
        </motion.div>
      </div>

    )
  }

  const renderParenthesisTag = (tag: string) => {
    return (
      <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider text-black/35 font-sans px-1 select-none self-center pointer-events-none">
        ({tag})
      </span>
    )
  }

  const renderRowDividerImage = (src: string) => {
    return (
      <motion.div
        whileHover={{ scale: 1.1, rotate: 2 }}
        className="w-12 h-7 sm:w-16 sm:h-9 md:w-20 md:h-11 rounded-full overflow-hidden border border-black/10 shadow-sm mx-2 sm:mx-3 flex-shrink-0 select-none self-center bg-neutral-100 cursor-pointer hidden sm:flex"
      >
        <img
          src={src}
          alt=""
          className="w-full h-full object-cover filter  contrast-125  transition-all duration-500 ease-out"
        />
      </motion.div>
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
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("STRATEGY")}
            {renderServiceText("brand-design", "Brand & Design")}
            {renderParenthesisTag("DESIGN")}
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("DESIGN")}
            {renderServiceText("web-experience", "Web Experience")}
            {renderRowDividerImage("/images/seo.png")}
            {renderServiceText("seo-architecture", "SEO Architecture")}
            {renderParenthesisTag("SEARCH")}
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("ACQUISITION")}
            {renderServiceText("paid-ads", "High-ROAS Paid Ads")}
            {renderRowDividerImage("/images/ads.png")}
            {renderServiceText("conversion-opt", "Conversion Optimization")}
            {renderParenthesisTag("VELOCITY")}
          </div>

          {/* Row 4 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 border-b border-black/5 w-full max-w-6xl">
            {renderParenthesisTag("CREATIVE")}
            {renderServiceText("social-amplification", "Social Amplification")}
            {renderRowDividerImage("/images/ai.png")}
            {renderServiceText("ai-logic", "AI Chatbots & Logic")}
            {renderParenthesisTag("INTELLIGENCE")}
          </div>

          {/* Row 5 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-2 text-center py-2 md:py-3 w-full max-w-6xl">
            {renderParenthesisTag("CINEMA")}
            {renderServiceText("video-production", "Video Production")}
            {renderParenthesisTag("GLOBAL")}
          </div>
        </div>
      </div>
    </section>
  )
}
