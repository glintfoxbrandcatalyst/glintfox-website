import React from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { GrainHeading } from "@/components/ui/GrainHeading"
import cinematographyContent from "@/content/services/cinematography.json"

const BTS = cinematographyContent.sections.behindTheScenes
const BTS_ITEMS = BTS.items.map((item) => ({
  image: item.image,
  title: item.title,
  tag: item.tag,
  desc: item.description,
}))

export default function BtsGallery() {
  return (
    <section className="relative w-full py-16 sm:py-24 md:py-36 bg-background text-foreground px-4 sm:px-6 md:px-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none z-0"
        style={{
          background:
            "radial-gradient(48% 48% at 50% 50%, rgba(171, 50, 0, 0.14) 0%, rgba(171, 50, 0, 0.04) 48%, transparent 74%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-12 md:mb-24">
          <Badge variant="outline" className="mb-4 border-[#AB3200]/40 bg-[#AB3200]/10 text-[#AB3200] font-mono tracking-widest text-[10px] uppercase">
            {BTS.badge}
          </Badge>
          <GrainHeading className="whitespace-normal max-w-full text-[clamp(1.75rem,7vw,3.75rem)]">
            {BTS.heading}
          </GrainHeading>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-sans max-w-xl font-medium">
            {BTS.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {BTS_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden bg-neutral-950 p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(171,50,0,0.45)] flex flex-col"
            >
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-neutral-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />

                <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest bg-black/60 md:backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
                  {item.tag}
                </span>
              </div>

              <div className="flex flex-col flex-grow px-2 pb-2">
                <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-white mb-2 transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="text-neutral-450 font-sans text-xs sm:text-sm leading-relaxed font-semibold">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
