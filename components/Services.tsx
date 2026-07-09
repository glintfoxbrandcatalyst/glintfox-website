"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const HOVER_IMAGE_WIDTH = 140 // in pixels (adjustable)
const HOVER_IMAGE_GAP = 12    // gap between image and hovered text in pixels (adjustable)

const SERVICES_DATA = [
  {
    id: "cinematography",
    title: "Cinematography",
    tag: "CINEMA",
    image: "/home-service-section-6.jpg",
    hoverTitle: "Tell Stories",
    gradient: "from-[#FFCE7A] to-[#E38900]",
    hoverColor: "#E38900",
  },
  {
    id: "cgi-animation",
    title: "CGI Animation",
    tag: "MOTION",
    image: "/home-service-section-7.jpg",
    hoverTitle: "Simulate Worlds",
    gradient: "from-[#FA95F0] to-[#7C0170]",
    hoverColor: "#7C0170",
  },
  {
    id: "brand-design",
    title: "Branding & Design",
    tag: "IDENTITY",
    image: "/home-service-section-1.jpg",
    hoverTitle: "Create Identity",
    gradient: "from-[#FA95F0] to-[#7C0170]",
    hoverColor: "#7C0170",
  },
  {
    id: "web-development",
    title: "Website Development",
    tag: "ENGINEERING",
    image: "/home-service-section-2.jpg",
    hoverTitle: "Scale Digital",
    gradient: "from-[#7CA4FF] to-[#012874]",
    hoverColor: "#012874",
  },
  {
    id: "pr-management",
    title: "PR Management",
    tag: "INFLUENCE",
    image: "/home-service-section-5.jpg",
    hoverTitle: "Command Press",
    gradient: "from-[#FFCE7A] to-[#E38900]",
    hoverColor: "#E38900",
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    tag: "GROWTH",
    image: "/home-service-section-4.jpg",
    hoverTitle: "Go Viral",
    gradient: "from-[#FFA6C1] to-[#CD0140]",
    hoverColor: "#CD0140",
  },
  {
    id: "visual-storytelling",
    title: "Visual Storytelling",
    tag: "CREATIVE",
    image: "/home-service-section-3.jpg",
    hoverTitle: "Engage Minds",
    gradient: "from-[#FA95F0] to-[#7C0170]",
    hoverColor: "#7C0170",
  },
]

export function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const leaveTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)
  const enterTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = (id: string) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current)
      leaveTimeoutRef.current = null
    }
    // Add a slight delay before triggering hover to prevent accidental glitches when moving mouse quickly
    enterTimeoutRef.current = setTimeout(() => {
      setHoveredId(id)
    }, 80)
  }

  const handleMouseLeave = () => {
    if (enterTimeoutRef.current) {
      clearTimeout(enterTimeoutRef.current)
      enterTimeoutRef.current = null
    }
    leaveTimeoutRef.current = setTimeout(() => {
      setHoveredId(null)
    }, 80)
  }

  React.useEffect(() => {
    return () => {
      if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current)
      if (enterTimeoutRef.current) clearTimeout(enterTimeoutRef.current)
    }
  }, [])

  const renderServiceText = (id: string, label: string) => {
    const srv = SERVICES_DATA.find((s) => s.id === id)
    if (!srv) return null

    const isHovered = hoveredId === id
    const idx = SERVICES_DATA.findIndex((s) => s.id === id)
    const isImageLeft = idx !== -1 && idx % 2 === 0

    return (
      <Link
        href={`/services/${id}`}
        id={id}
        className={`relative flex items-center ${isHovered ? "z-20" : "z-0"} scroll-mt-32 cursor-default`}
      >
        <motion.span
          layout
          onMouseEnter={() => handleMouseEnter(id)}
          onMouseLeave={handleMouseLeave}
          className="relative font-oswald text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight cursor-default select-none inline-flex items-center justify-center overflow-hidden h-8 sm:h-12 md:h-16 lg:h-20 antialiased whitespace-nowrap"
          animate={{
            color: isHovered ? (srv.hoverColor || "#E38900") : "#001b36",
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
                initial={{ y: "100%" }}
                animate={{
                  y: "0%",
                  transition: { type: "spring", stiffness: 200, damping: 15 }
                }}
                exit={{
                  y: "100%",
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                }}
                className={`flex items-center justify-center h-full antialiased whitespace-nowrap bg-gradient-to-b ${srv.gradient || "from-[#FA95F0] to-[#7C0170]"} bg-clip-text text-transparent font-bold ${isImageLeft ? "pl-0 sm:pl-[152px]" : "pr-0 sm:pr-[152px]"
                  }`}
              >
                {srv.hoverTitle || label}
              </motion.span>
            ) : (
              <motion.span
                key="normal"
                initial={{ y: "-100%" }}
                animate={{
                  y: "0%",
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                }}
                exit={{
                  y: "-100%",
                  transition: { type: "spring", stiffness: 200, damping: 15 }
                }}
                className="flex items-center justify-center h-full antialiased whitespace-nowrap text-inherit font-bold"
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
      </Link>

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
        className="w-10 h-6 sm:w-16 sm:h-9 md:w-20 md:h-11 rounded-full overflow-hidden border border-black/10 shadow-sm mx-1 sm:mx-3 flex-shrink-0 select-none self-center bg-neutral-100 cursor-pointer flex"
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
      className="relative w-full py-14 md:py-16 bg-[#FAF9F6] overflow-hidden px-4 sm:px-6 md:px-12 border-t border-black/5"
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
        <div className="w-full flex flex-col gap-2 sm:gap-0 items-center">
          {/* Row 1 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-1 sm:gap-x-4 gap-y-1 sm:gap-y-2 text-center w-full max-w-6xl">
            {renderParenthesisTag("IDENTITY")}
            {renderServiceText("brand-design", "Branding & Design")}
            {renderParenthesisTag("CREATIVE")}
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-1 sm:gap-x-4 gap-y-1 sm:gap-y-2 text-center w-full max-w-6xl">
            {renderParenthesisTag("ENGINEERING")}
            {renderServiceText("web-development", "Website Development")}
            {renderRowDividerImage("/home-service-section-6.jpg")}
            {renderServiceText("cgi-animation", "CGI Animation")}
            {renderParenthesisTag("MOTION")}
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-1 sm:gap-x-4 gap-y-1 sm:gap-y-2 text-center w-full max-w-6xl">
            {renderParenthesisTag("GROWTH")}
            {renderServiceText("social-media", "Social Media Marketing")}
          </div>

          {/* Row 4 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-1 sm:gap-x-4 gap-y-1 sm:gap-y-2 text-center w-full max-w-6xl">
            {renderServiceText("pr-management", "PR Management")}
            {renderParenthesisTag("INFLUENCE")}
          </div>

          {/* Row 5 */}
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-1 sm:gap-x-4 gap-y-1 sm:gap-y-2 text-center w-full max-w-6xl">
            {renderParenthesisTag("CINEMA")}
            {renderServiceText("cinematography", "Cinematography")}
            {renderRowDividerImage("/home-service-section-7.jpg")}
            {renderServiceText("visual-storytelling", "Visual Storytelling")}
            {renderParenthesisTag("CREATIVE")}
          </div>
        </div>
      </div>
    </section>
  )
}
