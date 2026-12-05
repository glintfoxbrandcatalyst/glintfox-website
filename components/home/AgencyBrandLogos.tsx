import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import {
  CLIENT_BRANDS,
  CLIENT_PORTFOLIO_LOGOS,
} from "../../3d-web/glint fox website/src/data/agencyData"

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

const logosWithSolidBackground = new Set([
  "contradiction.png",
  "mindspace-resilience.png",
  "perceptions.png",
  "ranyal.png",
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
  const hasSolidBackground = logosWithSolidBackground.has(logo)

  return (
    <div
      className={`relative flex h-20 w-32 shrink-0 items-center justify-center px-3 sm:h-24 sm:w-40 ${
        hasSolidBackground ? "rounded-md bg-white" : ""
      }`}
    >
      <Image
        src={`/brands-logos/${logo}`}
        alt={logo.replace(".png", "").replace(/-/g, " ")}
        width={160}
        height={96}
        className={`max-h-16 w-full object-contain transition-opacity ${
          hasSolidBackground ? "mix-blend-multiply grayscale opacity-70" : "brightness-0 invert opacity-60 hover:opacity-100"
        }`}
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

      <div className="agency-marquee-wrap relative flex flex-col gap-3 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#050507] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#050507] to-transparent sm:w-28" />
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

      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-3.5 px-5 sm:grid-cols-2 sm:px-8 md:grid-cols-3 lg:grid-cols-4 lg:px-12">
        {CLIENT_PORTFOLIO_LOGOS.map((client) => {
          const logo = portfolioLogoAssets[client.id]

          return (
            <a
              key={client.id}
              href={client.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex min-w-0 flex-col justify-between rounded-lg p-4 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="flex h-16 items-center justify-center gap-3 rounded-md bg-white/[0.03] px-3">
                {logo ? (
                  <Image
                    src={`/brands-logos/${logo}`}
                    alt={client.name}
                    width={140}
                    height={52}
                    className="max-h-12 w-auto max-w-[140px] object-contain"
                  />
                ) : (
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold tracking-wider text-white"
                    style={{ borderColor: `${client.accent}88`, boxShadow: `inset 0 0 18px ${client.accent}24` }}
                  >
                    {client.monogram}
                  </span>
                )}
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-white">{client.name}</span>
                  <span className="block truncate font-mono text-[10px] text-white/45">{client.sector}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFA41B]" />
              </div>
            </a>
          )
        })}
      </div>

      <div className="agency-marquee-wrap mt-8 overflow-hidden border-t border-white/[0.06] pt-6">
        <div className="agency-marquee-left items-center whitespace-nowrap">
          {[...CLIENT_BRANDS, ...CLIENT_BRANDS].map((brand, index) => (
            <span
              key={`${brand}-${index}`}
              className="flex items-center gap-7 px-6 font-display text-xl font-bold uppercase tracking-[0.08em] text-white/45 sm:px-9 sm:text-2xl"
            >
              {brand}
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFA41B]/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}