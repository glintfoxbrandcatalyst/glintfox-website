import React from "react"
import Image from "next/image"
import { GrainHeading } from "@/components/ui/GrainHeading"
import cinematographyContent from "@/content/services/cinematography.json"

const HERO = cinematographyContent.sections.hero
const STRONG_WHITE_GRAIN_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncG type='linear' slope='0.65' intercept='0.48'/%3E%3CfeFuncB type='linear' slope='0.65' intercept='0.48'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export default function CameraHero() {
  return (
    <section className="relative w-full bg-background text-white overflow-hidden pt-14 md:pt-16">
      <div className="relative w-full">
        {/* Mobile Hero Image */}
        <Image
          src={HERO.image.mobile}
          alt={HERO.image.alt}
          width={1080}
          height={1920}
          priority
          sizes="100vw"
          className="w-full h-[76svh] max-h-[680px] object-cover object-center block md:hidden select-none pointer-events-none"
        />

        {/* Desktop Hero Image */}
        <Image
          src={HERO.image.desktop}
          alt={HERO.image.alt}
          width={2520}
          height={1080}
          priority
          sizes="100vw"
          className="w-full h-auto hidden md:block select-none pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[62%]"
          style={{
            background:
              "linear-gradient(to top, var(--background) 0%, var(--background) 12%, rgba(5, 5, 7, 0.85) 36%, rgba(5, 5, 7, 0.36) 66%, transparent 100%)",
          }}
        />

        <div className="pointer-events-none absolute inset-0 z-10 flex w-full flex-col items-center justify-end px-3 pb-10 text-center sm:px-8 sm:pb-12 md:px-10 md:pb-24 lg:pb-28">
          <div className="inline-flex max-w-full flex-col items-start text-left">
            <GrainHeading
              as="p"
              gradient="linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(255,152,102,0.78) 38%, rgba(171,50,0,0.95) 72%, rgba(255,255,255,0.25) 100%)"
              className="mb-1 sm:mb-2 ml-1 sm:ml-2 md:ml-3 px-0 py-0 font-sans font-extrabold uppercase text-[clamp(1.1rem,4.2vw,1.75rem)] md:text-[clamp(1.2rem,3.2vw,3.25rem)] leading-none tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            >
              {HERO.eyebrow}
            </GrainHeading>
            <GrainHeading
              as="h1"
              gradient="linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.92) 18%, rgba(220, 224, 232, 0.85) 58%, #ffffff 100%)"
              className="px-0 py-0 font-display font-black uppercase text-[clamp(2.1rem,9.6vw,4.5rem)] md:text-[clamp(3rem,10.8vw,11.5rem)] tracking-tight leading-[0.88] drop-shadow-[0_10px_36px_rgba(0,0,0,0.85)]"
              style={{
                backgroundImage: `${STRONG_WHITE_GRAIN_URI}, linear-gradient(to top, #050507 0%, rgba(16, 16, 20, 0.92) 18%, rgba(220, 224, 232, 0.85) 58%, #ffffff 100%)`,
                backgroundSize: "110px 110px, 100% 100%",
                backgroundBlendMode: "multiply, normal",
              }}
            >
              {HERO.headline}
            </GrainHeading>
          </div>
        </div>
      </div>
    </section>
  )
}
