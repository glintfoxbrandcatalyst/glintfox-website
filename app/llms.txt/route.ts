import { SITE, absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"

function buildLlmsTxt(): string {
  const servicesList = SITE.services
    .map(
      (service) =>
        `- [${service.name}](${absoluteUrl(service.href)}): ${service.description}`
    )
    .join("\n")

  const foundersList = SITE.founders
    .map((founder) => `- **${founder.name}** — ${founder.jobTitle}: ${founder.bio}`)
    .join("\n")

  const socialsList = SITE.sameAs.map((url) => `- ${url}`).join("\n")

  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Agency Overview",
    `- Brand Name: ${SITE.name} (${SITE.shortName})`,
    `- Legal Entity: ${SITE.legalName}`,
    `- Founded: ${SITE.foundingDate}`,
    `- Tagline: ${SITE.tagline}`,
    `- Website: ${SITE.url}`,
    `- Location: ${SITE.address.full}`,
    `- Coordinates: ${SITE.geo.latitude}, ${SITE.geo.longitude}`,
    `- Email: ${SITE.email}`,
    `- Phone: ${SITE.phone}`,
    "",
    "## Key Pages",
    `- [Home](${absoluteUrl("/")}): Full-service digital marketing, creative production, and growth studio overview.`,
    `- [Services Directory](${absoluteUrl("/services")}): Complete index of all seven specialized creative and growth divisions.`,
    `- [Our Story](${absoluteUrl("/our-story")}): Studio philosophy, history, and leadership team in Karachi, Pakistan.`,
    `- [Contact](${absoluteUrl("/contact")}): Request a free growth audit or reach the Karachi studio.`,
    "",
    "## Core Services",
    servicesList,
    "",
    "## Leadership",
    foundersList,
    "",
    "## Official Profiles",
    socialsList,
    "",
    "## Crawling & Citation",
    `- Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    `- Robots: ${absoluteUrl("/robots.txt")}`,
    "",
  ].join("\n")
}

export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
