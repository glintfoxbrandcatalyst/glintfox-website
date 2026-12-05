import Image from "next/image"

const logos = [
  "borage.png",
  "built-perception.png",
  "clover.png",
  "contradiction.png",
  "dear-croissant.png",
  "defirio.png",
  "eclat-de-nova.png",
  "elara.png",
  "fossil.png",
  "ghazi-security.png",
  "imanergy.png",
  "klay.png",
  "ktore.png",
  "lyte.png",
  "marcopolo-events.png",
  "marcopolo.png",
  "mindspace-resilience.png",
  "mizaaj.png",
  "nova-color.png",
  "perceptions.png",
  "poet.png",
  "prime-proper.png",
  "ranyal.png",
  "realspice.png",
  "rt.png",
  "seasons.png",
  "silo.png",
  "suriya.png",
  "the-mansion.png",
  "vescaro.png",
  "yamata.png",
  "z-and-s.png",
]

const badgeLogos = new Set([
  "mindspace-resilience.png",
  "ranyal.png",
])

const invertedDarkTextLogos = new Set([
  "contradiction.png",
])

const portfolioLogoAssets: Record<string, string> = {
  "dear-croissant": "dear-croissant.png",
  "real-spice": "realspice.png",
  "built-perceptions": "built-perception.png",
  contradictions: "contradiction.png",
  "suriya-catering": "suriya.png",
  "rt-royale": "rt.png",
  ktore: "ktore.png",
  "the-silo": "silo.png",
  "perceptions-lifestyle": "perceptions.png",
}

function LogoItem({ logo }: { logo: string }) {
  const isBadgeLogo = badgeLogos.has(logo)
  const isInvertedDarkText = invertedDarkTextLogos.has(logo)

  const filterClass = isInvertedDarkText
    ? "grayscale invert contrast-125 opacity-80 hover:opacity-100"
    : isBadgeLogo
      ? "grayscale brightness-125 contrast-115 opacity-80 hover:opacity-100"
      : "brightness-0 invert opacity-75 hover:opacity-100"

  return (
    <div className="relative flex h-20 w-32 shrink-0 items-center justify-center px-3 sm:h-24 sm:w-40">
      <Image
        src={`/brands-logos/${logo}`}
        alt={logo.replace(".png", "").replace(/-/g, " ")}
        width={160}
        height={96}
        className={`max-h-16 w-full object-contain transition-opacity duration-300 ${filterClass}`}
        sizes="(max-width: 640px) 128px, 160px"
      />
    </div>
  )
}

export default function AgencyBrandLogos() {
  const firstRow = logos.filter((_, index) => index % 2 === 0)
  const secondRow = logos.filter((_, index) => index % 2 !== 0)

  return (
    <section id="brands" className="relative overflow-hidden border-y border-white/10 py-20 sm:py-24">
      <div className="mx-auto mb-10 max-w-7xl px-5 text-center sm:px-8 lg:px-12">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#00B4FF]">
          Trusted partner ecosystem
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
          Brands we&apos;ve scaled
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