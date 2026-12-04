import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Flame } from "lucide-react"
import { EXPERTISE_COLUMNS } from "../../3d-web/glint fox website/src/data/agencyData"

const services = [
  {
    ...EXPERTISE_COLUMNS[0].services[0],
    title: "Social Growth",
    image: "/services/carousel/social-growth-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(228,132,4,.42), rgba(4,180,244,.3) 50%, #080b12 100%)",
    href: "/services/social-media",
  },
  {
    ...EXPERTISE_COLUMNS[0].services[1],
    title: "PR Management",
    image: "/services/carousel/pr-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(244,172,4,.4), rgba(132,4,108,.32) 50%, #080b12 100%)",
    href: "/services/pr-management",
  },
  {
    ...EXPERTISE_COLUMNS[1].services[0],
    title: "CGI Creation",
    image: "/services/carousel/cgi-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(4,180,244,.42), rgba(4,4,68,.4) 50%, #080b12 100%)",
    href: "/services/cgi-animation",
  },
  {
    ...EXPERTISE_COLUMNS[1].services[1],
    title: "Brand Identity",
    image: "/services/carousel/branding-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(220,124,4,.4), rgba(124,4,108,.34) 50%, #080b12 100%)",
    href: "/services/brand-design",
  },
  {
    ...EXPERTISE_COLUMNS[2].services[0],
    title: "Website Design",
    image: "/services/carousel/web-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(244,164,4,.4), rgba(4,172,236,.3) 50%, #080b12 100%)",
    href: "/services/web-development",
  },
  {
    ...EXPERTISE_COLUMNS[3].services[0],
    title: "Cinematography",
    image: "/services/carousel/cinematography-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(100,4,100,.42), rgba(4,4,68,.4) 50%, #080b12 100%)",
    href: "/services/cinematography",
  },
  {
    ...EXPERTISE_COLUMNS[3].services[1],
    title: "Video Marketing",
    image: "/services/carousel/dvc-carousel.jpg",
    gradient: "linear-gradient(115deg, rgba(236,156,4,.42), rgba(244,180,4,.32) 38%, rgba(4,180,244,.28) 72%, #080b12 100%)",
    href: "/services/dvc-marketing",
  },
]

export default function AgencyServicesStack() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-x-clip border-y border-white/10 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#04b4f4]">
            Services
          </p>
          <h2
            id="services-heading"
            className="max-w-4xl font-display text-3xl font-bold uppercase leading-[0.98] text-white sm:text-4xl md:text-5xl"
          >
            Everything you need to grow your brand
          </h2>
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col gap-12 pb-24">
          {services.map((service, index) => (
            <Link
              key={service.name}
              href={service.href}
              style={{
                top: `calc(6rem + ${index * 12}px)`,
                zIndex: index + 1,
                background: service.gradient,
              }}
              className="group sticky grid min-h-[430px] grid-cols-1 overflow-hidden rounded-2xl border border-white/15 p-5 text-white shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-shadow hover:border-white/30 sm:p-7 md:min-h-[340px] md:grid-cols-[1fr_290px] md:gap-8 md:p-9"
            >
              <div className="flex flex-col justify-between gap-8">
                <div className="mb-1 flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-white/65">
                    SERVICE 0{index + 1} / 07
                  </span>
                  <Flame className="h-5 w-5 shrink-0 text-[#04b4f4]" />
                </div>

                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-white/70 sm:text-base">
                    {service.detail}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85 transition-colors group-hover:text-[#04b4f4]">
                  Explore service
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="relative mt-2 min-h-[210px] overflow-hidden rounded-xl border border-white/20 bg-black/20 [perspective:1000px] md:mt-0 md:min-h-[280px]">
                <div className="absolute inset-3 overflow-hidden rounded-lg border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.38)] transition-transform duration-500 group-hover:rotate-y-[-3deg] group-hover:rotate-x-[2deg] group-hover:scale-[1.025]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 90vw, 290px"
                    className="object-cover mix-blend-screen opacity-90 saturate-[1.2]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-cyan-300/10 via-transparent to-violet-950/30" />
                </div>
                <div aria-hidden="true" className="absolute bottom-5 right-5 h-12 w-12 rotate-12 border border-white/30 bg-gradient-to-br from-white/25 to-transparent shadow-lg backdrop-blur-sm transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}