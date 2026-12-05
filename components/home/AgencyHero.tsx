"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import gsap from "gsap"

type AgencyHeroProps = {
  onOpenAudit: () => void
  onNavigate: (selector: string) => void
}

export default function AgencyHero({ onOpenAudit, onNavigate }: AgencyHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".home-hero-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.12,
        }
      )
    }, sectionRef)

    return () => context.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center pb-16 pt-28 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <div className="home-hero-stagger mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 backdrop-blur-md">
            <Image
              src="/logo.png"
              alt="Glintfox"
              width={105}
              height={42}
              priority
              className="h-7 w-auto max-w-[105px] object-contain"
            />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/85 sm:text-[11px] sm:tracking-[0.18em]">
              Karachi, Pakistan · 3D Brand Motion &amp; Growth
            </span>
          </div>

          <h1 className="home-hero-stagger font-display text-[clamp(3.35rem,7.8vw,6.85rem)] font-extrabold uppercase leading-[0.88] text-white">
            Catalyze <br />
            <span className="text-gradient-catalyst">the future.</span>
          </h1>

          <p className="home-hero-stagger mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-[17px]">
            We fuse 3D brand motion, cinematic storytelling, bespoke digital experiences,
            and aggressive growth strategy to propel ambitious brands.
          </p>

          <div className="home-hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_0_32px_rgba(255,107,26,0.38)] transition-all hover:scale-[1.02] sm:px-7 sm:tracking-[0.16em]"
            >
              <span>Get Your Free Audit</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="#services"
              onClick={(event) => {
                event.preventDefault()
                onNavigate("#services")
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#00B4FF]/35 bg-[#00B4FF]/[0.06] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-white/95 backdrop-blur-md transition-colors hover:border-[#00B4FF] hover:bg-[#00B4FF]/15 sm:tracking-[0.16em]"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="h-4 w-4 text-[#00B4FF] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="home-hero-stagger mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.12em] text-white/50 sm:grid-cols-3 sm:tracking-[0.14em]">
            <div>
              <span className="block font-display text-2xl font-bold text-white">9,600+</span>
              <span className="font-mono text-[10px]">Real-Time WebGL Particles</span>
            </div>
            <div className="sm:border-l sm:border-white/10 sm:pl-6">
              <span className="block font-display text-2xl font-bold text-[#FFA41B]">7 Core</span>
              <span className="font-mono text-[10px]">Motion &amp; Growth Disciplines</span>
            </div>
            <div className="col-span-2 sm:col-span-1 sm:border-l sm:border-white/10 sm:pl-6">
              <span className="block font-display text-2xl font-bold text-[#00B4FF]">60 FPS</span>
              <span className="font-mono text-[10px]">Scroll-Driven Morphing</span>
            </div>
          </div>
        </div>
        <div className="hidden min-h-[420px] lg:col-span-5 lg:block" aria-hidden="true" />
      </div>

      <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/40 md:flex">
        <span className="h-4 w-px animate-pulse bg-gradient-to-b from-[#F59E0B] to-transparent" />
        <span>Scroll to Morph</span>
      </div>
    </section>
  )
}