import Image from "next/image"
import homeContent from "@/content/home.json"

const BRAND_LOGOS_SECTION = homeContent.sections.brandLogos

const badgeLogos = new Set([
  "/brands-logos/mindspace-resilience.png",
  "/brands-logos/ranyal.png",
])

const invertedDarkTextLogos = new Set([
  "/brands-logos/contradiction.png",
])

function LogoItem({ logo }: { logo: { name: string; asset: string } }) {
  const isBadgeLogo = badgeLogos.has(logo.asset)
  const isInvertedDarkText = invertedDarkTextLogos.has(logo.asset)

  const filterClass = isInvertedDarkText
    ? "grayscale invert contrast-125 opacity-80 hover:opacity-100"
    : isBadgeLogo
      ? "grayscale brightness-125 contrast-115 opacity-80 hover:opacity-100"
      : "brightness-0 invert opacity-75 hover:opacity-100"

  return (
    <div className="relative flex h-20 w-32 shrink-0 items-center justify-center px-3 sm:h-24 sm:w-40">
      <Image
        src={logo.asset}
        alt={logo.name}
        width={160}
        height={96}
        className={`max-h-16 w-full object-contain transition-opacity duration-300 ${filterClass}`}
        sizes="(max-width: 640px) 128px, 160px"
      />
    </div>
  )
}

export default function AgencyBrandLogos() {
  const logos = BRAND_LOGOS_SECTION.logos
  const firstRow = logos.filter((_, index) => index % 2 === 0)
  const secondRow = logos.filter((_, index) => index % 2 !== 0)

  return (
    <section id="brands" className="relative overflow-hidden border-y border-white/10 py-20 sm:py-24">
      <div className="mx-auto mb-10 max-w-7xl px-5 text-center sm:px-8 lg:px-12">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#00B4FF]">
          {BRAND_LOGOS_SECTION.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
          {BRAND_LOGOS_SECTION.heading}
        </h2>
      </div>

      <div className="agency-marquee-wrap relative flex flex-col gap-3 overflow-hidden border-y border-white/[0.08] bg-white/[0.045] py-6 backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#050507] via-[#050507]/70 to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#050507] via-[#050507]/70 to-transparent sm:w-28" />
        <div className="agency-marquee-left items-center gap-8 sm:gap-12">
          {[...firstRow, ...firstRow].map((logo, index) => (
            <LogoItem key={`brand-row-a-${index}`} logo={logo} />
          ))}
        </div>
        <div className="agency-marquee-right items-center gap-8 sm:gap-12">
          {[...secondRow, ...secondRow].map((logo, index) => (
            <LogoItem key={`brand-row-b-${index}`} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  )
}
