"use client"

import React, { useEffect, useRef, useState } from "react"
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
import homeContent from "@/content/home.json"

const SERVICES_SECTION = homeContent.sections.servicesStack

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

const GRAIN_TEXTURE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const SERVICE_VISUALS: Record<
  string,
  { art: ServiceArtVariant; secondaryColor: string; glowBackground: string }
> = {
  marketing: {
    art: "rocket",
    secondaryColor: "#7a0027",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 80%, rgba(215, 1, 69, 0.96) 0%, rgba(215, 1, 69, 0.68) 32%, rgba(122, 0, 39, 0.34) 60%, transparent 84%)",
      "radial-gradient(44% 68% at 0% 20%, rgba(255, 77, 130, 0.56) 0%, rgba(215, 1, 69, 0.32) 48%, transparent 78%)",
      "radial-gradient(56% 62% at 38% 96%, rgba(215, 1, 69, 0.44) 0%, transparent 74%)",
    ].join(", "),
  },
  "web-development": {
    art: "globe",
    secondaryColor: "#1d4b63",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 82%, rgba(58, 130, 164, 0.96) 0%, rgba(58, 130, 164, 0.7) 32%, rgba(29, 75, 99, 0.36) 60%, transparent 84%)",
      "radial-gradient(44% 68% at 0% 22%, rgba(112, 185, 218, 0.62) 0%, rgba(58, 130, 164, 0.32) 48%, transparent 78%)",
      "radial-gradient(56% 62% at 38% 96%, rgba(58, 130, 164, 0.46) 0%, transparent 74%)",
    ].join(", "),
  },
  "brand-identity": {
    art: "magnifier",
    secondaryColor: "#461248",
    glowBackground: [
      "radial-gradient(58% 92% at 2% 80%, rgba(139, 58, 143, 0.88) 0%, rgba(70, 18, 72, 0.88) 34%, rgba(70, 18, 72, 0.46) 62%, transparent 86%)",
      "radial-gradient(46% 70% at 0% 22%, rgba(168, 82, 173, 0.52) 0%, rgba(70, 18, 72, 0.42) 50%, transparent 80%)",
      "radial-gradient(58% 64% at 38% 96%, rgba(70, 18, 72, 0.62) 0%, transparent 76%)",
    ].join(", "),
  },
  "cgi-creation": {
    art: "cube",
    secondaryColor: "#00015F",
    glowBackground: [
      "radial-gradient(58% 92% at 2% 82%, rgba(51, 68, 255, 0.78) 0%, rgba(0, 1, 95, 0.94) 36%, rgba(0, 1, 95, 0.52) 64%, transparent 86%)",
      "radial-gradient(46% 70% at 0% 24%, rgba(82, 102, 255, 0.48) 0%, rgba(0, 1, 95, 0.48) 50%, transparent 80%)",
      "radial-gradient(58% 64% at 38% 96%, rgba(0, 1, 95, 0.72) 0%, transparent 76%)",
    ].join(", "),
  },
  cinematography: {
    art: "lens",
    secondaryColor: "#5e1b00",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 84%, rgba(224, 86, 26, 0.92) 0%, rgba(171, 50, 0, 0.86) 32%, rgba(94, 27, 0, 0.42) 60%, transparent 84%)",
      "radial-gradient(46% 70% at 0% 24%, rgba(171, 50, 0, 0.76) 0%, rgba(122, 35, 0, 0.36) 48%, transparent 78%)",
      "radial-gradient(56% 62% at 38% 96%, rgba(171, 50, 0, 0.52) 0%, transparent 74%)",
    ].join(", "),
  },
  "pr-management": {
    art: "loudspeaker",
    secondaryColor: "#9c6800",
    glowBackground: [
      "radial-gradient(54% 88% at 0% 86%, rgba(255, 212, 92, 0.94) 0%, rgba(237, 161, 0, 0.88) 30%, rgba(156, 104, 0, 0.42) 58%, transparent 84%)",
      "radial-gradient(46% 72% at 4% 26%, rgba(237, 161, 0, 0.74) 0%, rgba(180, 118, 0, 0.34) 48%, transparent 78%)",
      "radial-gradient(56% 62% at 40% 96%, rgba(237, 161, 0, 0.48) 0%, transparent 74%)",
    ].join(", "),
  },
  "dvc-marketing": {
    art: "play",
    secondaryColor: "#85002b",
    glowBackground: [
      "radial-gradient(56% 90% at 2% 84%, rgba(255, 72, 128, 0.88) 0%, rgba(215, 1, 69, 0.84) 30%, rgba(133, 0, 43, 0.4) 58%, transparent 84%)",
      "radial-gradient(46% 70% at 0% 24%, rgba(215, 1, 69, 0.72) 0%, rgba(133, 0, 43, 0.34) 48%, transparent 78%)",
      "radial-gradient(56% 62% at 38% 96%, rgba(215, 1, 69, 0.46) 0%, transparent 74%)",
    ].join(", "),
  },
}

const SERVICES: ServiceCardItem[] = SERVICES_SECTION.services.map((service) => ({
  ...service,
  ...(SERVICE_VISUALS[service.id] ?? SERVICE_VISUALS.marketing),
}))

interface ServiceStackCardProps {
  service: ServiceCardItem
  index: number
  total: number
  scrollYProgress: MotionValue<number>
  isDesktop: boolean
}

function ServiceStackCard({
  service,
  index,
  total,
  scrollYProgress,
  isDesktop,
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
      className={isDesktop ? "sticky" : "relative"}
      style={
        isDesktop
          ? {
              top: `calc(var(--stack-top-base) + ${index} * var(--stack-top-step))`,
              zIndex: index + 1,
            }
          : undefined
      }
    >
      <motion.div style={isDesktop ? { scale } : undefined} className="origin-top md:will-change-transform">
        <Link
          ref={cardRef}
          href={service.href}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="group relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.15] bg-[#0a0b0d] p-5 text-white shadow-[0_18px_42px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)] transition-[border-color] duration-300 hover:border-white/[0.28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:h-[460px] sm:rounded-[26px] sm:p-8 md:h-[550px] md:p-10 md:shadow-[0_28px_80px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.16)]"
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

          {/* 4. Lightweight monochrome film grain / noise overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.26] mix-blend-overlay md:opacity-[0.38]"
            style={{
              backgroundImage: GRAIN_TEXTURE_URI,
              backgroundRepeat: "repeat",
              backgroundSize: "190px 190px",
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
          <div className="relative z-20 flex flex-wrap items-end justify-between gap-2.5 md:justify-end">
            <span className="inline-flex items-center rounded-full border border-cyan-300/35 bg-[#072332]/95 px-3.5 py-1.5 text-[11px] font-medium text-white shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] md:hidden">
              Get Free Consultation
            </span>

            <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-2.5">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/45 bg-black/40 px-3 py-1.5 text-[11.5px] font-normal leading-none tracking-[-0.01em] text-white/92 transition-colors duration-300 group-hover:border-white/75 group-hover:bg-black/50 sm:px-4 sm:py-2 sm:text-[13px] md:bg-black/25 md:backdrop-blur-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 8. Subtle scroll-depth darkening scrim when buried under newer cards (desktop only) */}
          {isDesktop && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: dimOpacity }}
              className="pointer-events-none absolute inset-0 z-20 bg-black"
            />
          )}
        </Link>
      </motion.div>
    </div>
  )
}

export default function ServicesStack() {
  const stackRef = useRef<HTMLDivElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  })

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-x-clip bg-transparent py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#04b4f4]">
            {SERVICES_SECTION.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="text-grain-white max-w-4xl font-display text-3xl font-bold uppercase leading-[0.98] sm:text-4xl md:text-5xl"
          >
            {SERVICES_SECTION.heading}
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
              isDesktop={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
