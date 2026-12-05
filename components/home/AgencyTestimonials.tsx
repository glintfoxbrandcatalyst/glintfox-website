"use client"

import { Quote } from "lucide-react"
import { CLIENT_TESTIMONIALS } from "../../3d-web/glint fox website/src/data/agencyData"

const GLASS_NOISE_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

interface TestimonialItem {
  quote: string
  name: string
  role: string
  accent: string
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="flex w-[330px] shrink-0 self-stretch pr-5 sm:w-[410px] sm:pr-6 lg:w-[450px]">
      <blockquote className="group relative flex h-full min-h-[270px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-black/45 p-6 shadow-[0_20px_54px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-300 hover:border-white/[0.28] hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)] sm:min-h-[285px] sm:p-8">
        {/* Soft colored glass refraction glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(68% 72% at 6% 4%, ${item.accent}24 0%, transparent 70%), radial-gradient(50% 60% at 96% 100%, ${item.accent}14 0%, transparent 72%)`,
          }}
        />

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
          <div className="mb-5 flex items-center justify-between">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md"
              style={{ boxShadow: `0 0 20px ${item.accent}26` }}
            >
              <Quote className="h-4 w-4" style={{ color: item.accent }} />
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: item.accent,
                boxShadow: `0 0 12px ${item.accent}`,
              }}
            />
          </div>

          <p className="text-sm leading-relaxed text-white/85 sm:text-[15.5px] sm:leading-[1.68]">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <footer className="relative z-10 mt-7 flex items-center justify-between border-t border-white/10 pt-4">
          <div>
            <cite className="block text-sm font-semibold not-italic tracking-[-0.01em] text-white">
              {item.name}
            </cite>
            <span className="mt-0.5 block text-xs text-white/55">{item.role}</span>
          </div>
          <span
            aria-hidden="true"
            className="h-px w-8 rounded-full opacity-60 transition-all duration-300 group-hover:w-12 group-hover:opacity-100"
            style={{ backgroundColor: item.accent }}
          />
        </footer>
      </blockquote>
    </div>
  )
}

export default function AgencyTestimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FFA41B]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FFA41B]">
                Client voices
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold uppercase leading-[0.9] text-white">
              Trusted by <span className="text-gradient-catalyst">ambitious founders.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-right">
            Leaders across hospitality, fine dining, luxury interiors, audio hardware, and SaaS rely
            on GLINTFOX to turn brand motion into measurable momentum.
          </p>
        </div>
      </div>

      {/* Even, level, seamless infinite glassmorphic marquee */}
      <div className="agency-marquee-wrap relative overflow-hidden py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent sm:w-28 lg:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#050507] via-[#050507]/75 to-transparent sm:w-28 lg:w-36"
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