"use client"

import { Quote } from "lucide-react"
import homeContent from "@/content/home.json"

const TESTIMONIALS_SECTION = homeContent.sections.testimonials
const CLIENT_TESTIMONIALS = TESTIMONIALS_SECTION.items

const GLASS_NOISE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

interface TestimonialItem {
  quote: string
  name: string
  role: string
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="flex w-[195px] shrink-0 self-stretch pr-2.5 sm:w-[410px] sm:pr-6 lg:w-[450px]">
      <blockquote className="group relative flex h-full min-h-[135px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.14] bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/45 p-3 shadow-[0_20px_54px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-300 hover:border-white/[0.28] hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)] sm:min-h-[285px] sm:rounded-2xl sm:p-8">
      

        {/* Subtle analog noise / grain overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
          style={{
            backgroundImage: GLASS_NOISE_URI,
            backgroundRepeat: "repeat",
            backgroundSize: "170px 170px",
            filter: "contrast(155%) brightness(104%)",
          }}
        />

        {/* Delicate top glass sheen line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        <div className="relative z-10">
          <div className="mb-2 flex items-center justify-between sm:mb-5">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] backdrop-blur-md sm:h-9 sm:w-9 sm:rounded-xl"
              style={{ boxShadow: `0 0 20px 26` }}
            >
              <Quote className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
            </span>
          </div>

          <p className="text-[11px] leading-[1.42] text-white/85 sm:text-[15.5px] sm:leading-[1.68]">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <footer className="relative z-10 mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 sm:mt-7 sm:pt-4">
          <div>
            <cite className="block text-[11px] font-semibold not-italic tracking-[-0.01em] text-white sm:text-sm">
              {item.name}
            </cite>
            <span className="mt-0.5 block text-[9.5px] text-white/55 sm:text-xs">{item.role}</span>
          </div>
          
        </footer>
      </blockquote>
    </div>
  )
}

export default function AgencyTestimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-16 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-3 sm:mb-3">
              <span className="h-px w-6 bg-[#FFA41B] sm:w-8" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFA41B] sm:text-xs sm:tracking-[0.22em]">
                {TESTIMONIALS_SECTION.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-[clamp(1.95rem,7.8vw,4.35rem)] font-extrabold uppercase leading-[0.95] text-white sm:text-[clamp(2.5rem,5.2vw,4.35rem)] sm:leading-[0.9]">
              {TESTIMONIALS_SECTION.heading.prefix}{" "}
              <span className="text-gradient-catalyst">{TESTIMONIALS_SECTION.heading.highlight}</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm md:text-right">
            {TESTIMONIALS_SECTION.description}
          </p>
        </div>
      </div>

      {/* Even, level, seamless infinite glassmorphic marquee */}
      <div className="agency-marquee-wrap relative overflow-hidden py-3 sm:py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent sm:w-28 lg:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#050507] via-[#050507]/75 to-transparent sm:w-28 lg:w-36"
        />

        <div
          className="agency-marquee-left items-stretch"
          style={{ animationDuration: "42s" }}
        >
          <div className="flex shrink-0 items-stretch">
            {CLIENT_TESTIMONIALS.map((item) => (
              <TestimonialCard key={`t-a-${item.name}`} item={item} />
            ))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-stretch">
            {CLIENT_TESTIMONIALS.map((item) => (
              <TestimonialCard key={`t-b-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}