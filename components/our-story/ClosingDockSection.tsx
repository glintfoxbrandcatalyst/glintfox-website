import React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { NoiseLayer } from "./NoiseLayer"
import ourStoryContent from "@/content/our-story.json"

const CLOSING = ourStoryContent.sections.closing

export function ClosingDockSection() {
  return (
    <section className="relative w-full">
      <div className="w-full relative overflow-hidden bg-white/[0.025] md:backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 95% at 0% 100%, rgba(237, 161, 0, 0.22), transparent 72%), radial-gradient(50% 95% at 100% 0%, rgba(58, 130, 164, 0.24), transparent 72%)",
          }}
        />
        <NoiseLayer opacity={0.3} />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#EDA100] block mb-4">
              {CLOSING.eyebrow}
            </span>
            <h2 className="font-display normal-case text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white max-w-2xl">
              {CLOSING.heading}
            </h2>
            <p className="mt-5 font-display text-base sm:text-lg text-white/70 max-w-xl leading-[1.7]">
              {CLOSING.description}
            </p>
            {CLOSING.closingThought && (
              <p className="mt-6 font-display text-base sm:text-lg italic font-medium text-[#6ec2e8]">
                {CLOSING.closingThought}
              </p>
            )}
          </div>

          <div className="lg:col-span-4 p-8 sm:p-12 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Link
                href={CLOSING.primaryAction.href}
                className="group inline-flex items-center justify-between gap-4 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_32px_rgba(255,107,26,0.32)] transition-transform duration-300 hover:scale-[1.02]"
              >
                <span>{CLOSING.primaryAction.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href={CLOSING.secondaryAction.href}
                className="group inline-flex items-center justify-between gap-4 rounded-full border border-white/20 bg-white/[0.05] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.1]"
              >
                <span>{CLOSING.secondaryAction.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#3A82A4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="pt-5 border-t border-white/[0.1] flex flex-col gap-1.5 font-mono text-sm text-white/65">
              <a
                href={`mailto:${CLOSING.directContact.email}`}
                className="hover:text-[#EDA100] transition-colors"
              >
                {CLOSING.directContact.email}
              </a>
              <a
                href={CLOSING.directContact.phoneHref}
                className="hover:text-[#3A82A4] transition-colors"
              >
                {CLOSING.directContact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
