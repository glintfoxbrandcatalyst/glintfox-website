export interface SiteService {
  slug: string
  name: string
  href: string
  category: string
  description: string
}

export interface SiteFounder {
  name: string
  jobTitle: string
  image: string
  bio: string
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.glintfoxbrandcatalyst.com"

export const SITE = {
  url: rawSiteUrl.replace(/\/+$/, ""),
  name: "GlintFox Brand Catalyst",
  shortName: "GlintFox",
  legalName: "GLINTFOX Ltd.",
  foundingDate: "2018",
  tagline: "Catalyze your growth",
  description:
    "GlintFox Brand Catalyst is an independent digital marketing, creative, and growth studio in Karachi, Pakistan specializing in cinematography, CGI animation, brand design, web and mobile development, PR management, social media growth, and DVC marketing.",
  logo: "/logo.png",
  email: "info@glintfoxbrandcatalyst.com",
  phone: "+92 331 8999256",
  phoneHref: "tel:+923318999256",
  address: {
    streetAddress: "Z Signature By Z house, DHA Phase 6",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
    full: "Z Signature By Z house, DHA Phase 6, Karachi, Sindh, PK",
  },
  geo: {
    latitude: 24.7946151,
    longitude: 67.048612,
  },
  sameAs: [
    "https://www.linkedin.com/company/glintfox-brand-catalyst/",
    "https://www.instagram.com/glint.fox",
  ] as const,
  founders: [
    {
      name: "Bilal",
      jobTitle: "Founder & Growth Architect",
      image: "/new-images/our-story/bilal-v2.webp",
      bio: "Leads performance marketing, acquisition, conversion, and revenue growth systems.",
    },
    {
      name: "Munazza",
      jobTitle: "Founder & Creative Director",
      image: "/new-images/our-story/munazza-v2.webp",
      bio: "Leads art direction, brand identity, visual storytelling, and commercial cinematography.",
    },
  ] satisfies SiteFounder[],
  services: [
    {
      slug: "cinematography",
      name: "Cinematography & End-to-End Production",
      href: "/services/cinematography",
      category: "Commercial Film Production",
      description:
        "End-to-end commercial film execution, storyboarding, script development, studio shoots, color grading, and 4K/6K cinema delivery.",
    },
    {
      slug: "cgi-animation",
      name: "CGI Animation & 3D Motion Design",
      href: "/services/cgi-animation",
      category: "3D Motion & Visual Effects",
      description:
        "Photorealistic 3D product renders, fluid and physics simulations, FOOH campaigns, character animation, and visual effects.",
    },
    {
      slug: "brand-design",
      name: "Branding & Visual Identity Design",
      href: "/services/brand-design",
      category: "Brand Strategy & Identity",
      description:
        "Brand strategy, positioning, custom typography, visual identity systems, packaging, and comprehensive brand guidelines.",
    },
    {
      slug: "web-development",
      name: "Web & Mobile Development",
      href: "/services/web-development",
      category: "Web & Mobile Engineering",
      description:
        "High-performance business websites, custom web apps, Shopify Plus e-commerce stores, and iOS/Android mobile applications.",
    },
    {
      slug: "pr-management",
      name: "PR Management & Media Relations",
      href: "/services/pr-management",
      category: "Public Relations & Authority",
      description:
        "Media relations, press coverage, editorial placements, reputation management, and strategic PR campaigns.",
    },
    {
      slug: "social-media",
      name: "Social Media Growth & Strategy",
      href: "/services/social-media",
      category: "Social Media & Paid Growth",
      description:
        "Short-form video production, organic distribution loops, paid media campaigns, and platform growth management.",
    },
    {
      slug: "dvc-marketing",
      name: "DVC Marketing & Digital Video Commercials",
      href: "/services/dvc-marketing",
      category: "Digital Video Advertising",
      description:
        "Digital video commercial production, YouTube and OTT ad strategy, platform-specific cutdowns, hook engineering, and video SEO.",
    },
  ] satisfies SiteService[],
} as const

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return normalized === "/" ? SITE.url : `${SITE.url}${normalized}`
}

export function getServiceBySlug(slug: string): SiteService | undefined {
  return SITE.services.find((service) => service.slug === slug)
}
