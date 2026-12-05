"use client"

import React, { useRef, useState } from "react"
import Link from "next/link"
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import ServiceGlassArt, { type ServiceArtVariant } from "./ServiceGlassArt"

interface ServiceCardItem {
  id: string
  title: string
  href: string
  tags: string[]
  art: ServiceArtVariant
  accentColor: string
  secondaryColor: string
  glowBackground: string
}

const GRAIN_TEXTURE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const SERVICES: ServiceCardItem[] = [
  {
    id: "marketing",
    title: "Marketing",
    href: "/services/social-media",
    tags: ["Social Growth", "Paid Ads", "Content Systems", "Analytics"],
    art: "rocket",
    accentColor: "#38bdf8",
    secondaryColor: "#2563eb",
    glowBackground: [
      "radial-gradient(58% 92% at 2% 76%, rgba(14, 165, 233, 0.92) 0%, rgba(2, 132, 199, 0.68) 30%, rgba(29, 78, 216, 0.28) 58%, transparent 82%)",
      "radial-gradient(42% 65% at 0% 18%, rgba(56, 189, 248, 0.72) 0%, rgba(37, 99, 235, 0.34) 46%, transparent 78%)",
      "radial-gradient(55% 60% at 32% 96%, rgba(37, 99, 235, 0.42) 0%, transparent 72%)",
    ].join(", "),
  },
  {
    id: "web-development",
    title: "Web Development",
    href: "/services/web-development",
    tags: ["Landing Pages", "Animated Sites", "Custom Sites", "SEO"],
    art: "globe",
    accentColor: "#ffb81c",
    secondaryColor: "#e63917",
    glowBackground: [
      "radial-gradient(46% 86% at 0% 88%, rgba(255, 244, 112, 0.98) 0%, rgba(255, 168, 24, 0.9) 28%, rgba(232, 68, 20, 0.62) 56%, transparent 84%)",
      "radial-gradient(54% 82% at 6% 42%, rgba(255, 138, 28, 0.84) 0%, rgba(210, 42, 18, 0.46) 46%, transparent 78%)",
      "radial-gradient(64% 68% at 44% 96%, rgba(220, 60, 20, 0.56) 0%, rgba(128, 18, 16, 0.24) 48%, transparent 76%)",
    ].join(", "),
  },
  {
    id: "brand-identity",
    title: "Brand Identity",
    href: "/services/brand-design",
    tags: ["Visual Systems", "Typography", "Packaging", "Brand Books"],
    art: "magnifier",
    accentColor: "#a855f7",
    secondaryColor: "#6366f1",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 80%, rgba(168, 85, 247, 0.9) 0%, rgba(124, 58, 237, 0.66) 32%, rgba(79, 70, 229, 0.28) 60%, transparent 84%)",
      "radial-gradient(44% 68% at 0% 20%, rgba(192, 132, 252, 0.68) 0%, rgba(109, 40, 217, 0.32) 48%, transparent 78%)",
      "radial-gradient(55% 60% at 38% 96%, rgba(139, 92, 246, 0.4) 0%, transparent 72%)",
    ].join(", "),
  },
  {
    id: "cgi-creation",
    title: "CGI Creation",
    href: "/services/cgi-animation",
    tags: ["3D Product Films", "FOOH Campaigns", "Motion Worlds", "VFX"],
    art: "liquid",
    accentColor: "#22d3ee",
    secondaryColor: "#0284c7",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 82%, rgba(103, 232, 249, 0.92) 0%, rgba(6, 182, 212, 0.68) 30%, rgba(3, 105, 161, 0.3) 58%, transparent 84%)",
      "radial-gradient(44% 68% at 0% 24%, rgba(34, 211, 238, 0.66) 0%, rgba(14, 116, 144, 0.32) 48%, transparent 78%)",
      "radial-gradient(54% 60% at 36% 96%, rgba(14, 165, 233, 0.42) 0%, transparent 72%)",
    ].join(", "),
  },
  {
    id: "cinematography",
    title: "Cinematography",
    href: "/services/cinematography",
    tags: ["Brand Films", "Studio Shoots", "Color Grading", "Direction"],
    art: "lens",
    accentColor: "#34d399",
    secondaryColor: "#047857",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 84%, rgba(110, 231, 183, 0.88) 0%, rgba(16, 185, 129, 0.68) 30%, rgba(6, 95, 70, 0.34) 58%, transparent 84%)",
      "radial-gradient(44% 68% at 0% 24%, rgba(52, 211, 153, 0.62) 0%, rgba(4, 120, 87, 0.3) 48%, transparent 78%)",
      "radial-gradient(54% 60% at 38% 96%, rgba(5, 150, 105, 0.4) 0%, transparent 72%)",
    ].join(", "),
  },
  {
    id: "pr-management",
    title: "PR Management and Media Relations",
    href: "/services/pr-management",
    tags: ["Press Placement", "Founder Narrative", "Media Relations", "Authority"],
    art: "loudspeaker",
    accentColor: "#fb7185",
    secondaryColor: "#be123c",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 84%, rgba(253, 164, 175, 0.9) 0%, rgba(244, 63, 94, 0.72) 30%, rgba(159, 18, 57, 0.34) 58%, transparent 84%)",
      "radial-gradient(44% 68% at 0% 24%, rgba(251, 113, 133, 0.66) 0%, rgba(190, 18, 60, 0.32) 48%, transparent 78%)",
      "radial-gradient(54% 60% at 38% 96%, rgba(225, 29, 72, 0.42) 0%, transparent 72%)",
    ].join(", "),
  },
  {
    id: "dvc-marketing",
    title: "DVC Marketing",
    href: "/services/dvc-marketing",
    tags: ["DVC Commercials", "Performance Ads", "Hook Strategy", "ROAS"],
    art: "play",
    accentColor: "#fbbf24",
    secondaryColor: "#d97706",
    glowBackground: [
      "radial-gradient(54% 88% at 0% 86%, rgba(254, 240, 138, 0.94) 0%, rgba(245, 158, 11, 0.8) 30%, rgba(180, 83, 9, 0.4) 58%, transparent 84%)",
      "radial-gradient(46% 72% at 4% 28%, rgba(251, 191, 36, 0.7) 0%, rgba(217, 119, 6, 0.34) 48%, transparent 78%)",
      "radial-gradient(56% 62% at 40% 96%, rgba(234, 88, 12, 0.44) 0%, transparent 74%)",
    ].join(", "),
  },
]

interface ServiceStackCardProps {
  service: ServiceCardItem
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}

function ServiceStackCard({
  service,
  index,
  total,
  scrollYProgress,
}: ServiceStackCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Smooth scroll-linked stacking depth: cards gently scale down and dim as later cards cover them
  const step = 1 / Math.max(total - 1, 1)
  const start = index * step
  const end = Math.min(1, start + step * 1.4)
  const targetScale = 1 - (total - 1 - index) * 0.022

  const scale = useTransform(scrollYProgress, [start, end], [1, targetScale])
  const dimOpacity = useTransform(
    scrollYProgress,
    [start, end],
    [0, index === total - 1 ? 0 : 0.28]
  )

  // Silky spring physics for cursor-following pill and subtle 3D artwork parallax
  const rawMouseX = useMotionValue(0)
  const rawMouseY = useMotionValue(0)
  const rawParallaxX = useMotionValue(0)
  const rawParallaxY = useMotionValue(0)

  const pillX = useSpring(rawMouseX, { stiffness: 260, damping: 24, mass: 0.45 })
  const pillY = useSpring(rawMouseY, { stiffness: 260, damping: 24, mass: 0.45 })
  const artX = useSpring(rawParallaxX, { stiffness: 140, damping: 22, mass: 0.6 })
  const artY = useSpring(rawParallaxY, { stiffness: 140, damping: 22, mass: 0.6 })

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    rawMouseX.set(x)
    rawMouseY.set(y)

    const normX = (x / rect.width - 0.5) * 2
    const normY = (y / rect.height - 0.5) * 2
    rawParallaxX.set(normX * 14)
    rawParallaxY.set(normY * 10)
  }

  const handlePointerEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    rawMouseX.jump(x)
    rawMouseY.jump(y)
    setIsHovered(true)
  }

  const handlePointerLeave = () => {
    setIsHovered(false)
    rawParallaxX.set(0)
    rawParallaxY.set(0)
  }

  return (
    <div
      className="sticky"
      style={{
        top: `calc(var(--stack-top-base) + ${index} * var(--stack-top-step))`,
        zIndex: index + 1,
      }}
    >
      <motion.div style={{ scale }} className="origin-top will-change-transform">
        <Link
          ref={cardRef}
          href={service.href}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="group relative flex h-[430px] w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.15] bg-[#0a0b0d] p-6 text-white shadow-[0_28px_80px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.16)] transition-[border-color] duration-500 hover:border-white/[0.28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:h-[490px] sm:rounded-[26px] sm:p-8 md:h-[550px] md:p-10"
        >
          {/* 1. Luminous directional gradient glow (left & bottom-left fading to obsidian charcoal) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{ background: service.glowBackground }}
          />

          {/* 2. Subtle dark vignette along top-right so the right half stays deep obsidian */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 80% at 88% 22%, rgba(8, 9, 11, 0.72) 0%, rgba(8, 9, 11, 0.2) 55%, transparent 100%)",
            }}
          />

          {/* 3. Center translucent 3D glass sculpture with gentle mouse parallax */}
          <motion.div
            aria-hidden="true"
            style={{ x: artX, y: artY }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[250px] w-[250px] transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:h-[310px] sm:w-[310px] md:h-[370px] md:w-[370px]">
              <ServiceGlassArt
                variant={service.art}
                accentColor={service.accentColor}
                secondaryColor={service.secondaryColor}
                idPrefix={`svc-${service.id}`}
              />
            </div>
          </motion.div>

          {/* 4. Dual-layer monochrome film grain / noise overlay for tactile analog texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.46] mix-blend-overlay"
            style={{
              backgroundImage: GRAIN_TEXTURE_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "190px 190px",
              filter: "contrast(165%) brightness(106%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-soft-light"
            style={{
              backgroundImage: GRAIN_TEXTURE_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "140px 140px",
              filter: "contrast(185%)",
            }}
          />

          {/* 5. Top-left clean sans-serif title */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <h3 className="font-sans text-[28px] font-normal normal-case leading-[1.08] tracking-[-0.025em] text-white/95 sm:text-[36px] md:text-[44px]">
              {service.title}
            </h3>
          </div>

          {/* 6. Floating glossy consultation pill (follows mouse smoothly on hover) */}
          <motion.div
            aria-hidden="true"
            style={{
              x: pillX,
              y: pillY,
            }}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.88,
            }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="pointer-events-none absolute left-0 top-0 z-30 hidden -translate-x-1/2 -translate-y-1/2 md:block"
          >
            <span className="inline-flex items-center whitespace-nowrap rounded-full border border-cyan-300/35 bg-gradient-to-b from-[#0b3347]/95 to-[#04141e]/95 px-4 py-1.5 text-[11.5px] font-medium tracking-[0.01em] text-white shadow-[0_10px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md">
              Get Free Consultation
            </span>
          </motion.div>

          {/* 7. Bottom bar: mobile consultation pill + bottom-right crisp outlined tags */}
          <div className="relative z-20 flex flex-wrap items-end justify-between gap-3 md:justify-end">
            <span className="inline-flex items-center rounded-full border border-cyan-300/35 bg-gradient-to-b from-[#0b3347]/90 to-[#04141e]/90 px-3.5 py-1.5 text-[11px] font-medium text-white shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md md:hidden">
              Get Free Consultation
            </span>

            <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-2.5">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/45 bg-black/25 px-3.5 py-1.5 text-[12px] font-normal leading-none tracking-[-0.01em] text-white/92 backdrop-blur-md transition-colors duration-300 group-hover:border-white/75 group-hover:bg-black/40 sm:px-4 sm:py-2 sm:text-[13px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 8. Subtle scroll-depth darkening scrim when buried under newer cards */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-black"
          />
        </Link>
      </motion.div>
    </div>
  )
}

export default function AgencyServicesStack() {
  const stackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  })

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-x-clip border-y border-white/10 bg-[#060c11] py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#04b4f4]">
            Services
          </p>
          <h2
            id="services-heading"
            className="max-w-4xl font-display text-3xl font-bold uppercase leading-[0.98] text-white sm:text-4xl md:text-5xl"
          >
            Everything you need to grow your brand
          </h2>
        </div>

        <div
          ref={stackRef}
          className="relative mx-auto flex flex-col gap-8 pb-24 [--stack-top-base:4.75rem] [--stack-top-step:24px] sm:gap-10 md:gap-14 md:pb-32 md:[--stack-top-base:5.25rem] md:[--stack-top-step:56px]"
        >
          {SERVICES.map((service, index) => (
            <ServiceStackCard
              key={service.id}
              service={service}
              index={index}
              total={SERVICES.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
