import type { Metadata } from "next"
import { notFound } from "next/navigation"
import React from "react"
import CinematographyPage from "@/components/services/CinematographyPage"
import CgiAnimationPage from "@/components/services/CgiAnimationPage"
import BrandDesignPage from "@/components/services/BrandDesignPage"
import WebDevelopmentPage from "@/components/services/WebDevelopmentPage"
import PrManagementPage from "@/components/services/PrManagementPage"
import SocialMediaPage from "@/components/services/SocialMediaPage"
import DvcMarketingPage from "@/components/services/DvcMarketingPage"
import { JsonLd } from "@/components/seo/JsonLd"
import { SITE, absoluteUrl, getServiceBySlug } from "@/lib/site"
import cinematographyContent from "@/content/services/cinematography.json"
import cgiAnimationContent from "@/content/services/cgi-animation.json"
import brandDesignContent from "@/content/services/brand-design.json"
import webDevelopmentContent from "@/content/services/web-development.json"
import prManagementContent from "@/content/services/pr-management.json"
import socialMediaContent from "@/content/services/social-media.json"
import dvcMarketingContent from "@/content/services/dvc-marketing.json"

export const dynamicParams = false

interface PageProps {
  params: Promise<{ slug: string }>
}

const SERVICE_METADATA: Record<string, { title: string; description: string }> = {
  cinematography: cinematographyContent.metadata,
  "cgi-animation": cgiAnimationContent.metadata,
  "brand-design": brandDesignContent.metadata,
  "web-development": webDevelopmentContent.metadata,
  "pr-management": prManagementContent.metadata,
  "social-media": socialMediaContent.metadata,
  "dvc-marketing": dvcMarketingContent.metadata,
}

function stripBrandSuffix(title: string): string {
  return title.replace(/\s*\|\s*Glint[Ff]ox(?:\s+Brand\s+Catalyst)?$/i, "").trim()
}

export async function generateStaticParams() {
  return SITE.services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = SERVICE_METADATA[slug]

  if (!entry) {
    return {
      title: "Specialized Services",
      description:
        "Explore GlintFox Brand Catalyst services across cinematography, CGI, brand design, web development, PR, social media, and DVC marketing.",
    }
  }

  const pageTitle = stripBrandSuffix(entry.title)
  const canonicalPath = `/services/${slug}`
  const canonicalUrl = absoluteUrl(canonicalPath)

  return {
    title: pageTitle,
    description: entry.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: SITE.name,
      title: `${pageTitle} | ${SITE.name}`,
      description: entry.description,
      images: [
        {
          url: absoluteUrl(SITE.logo),
          alt: `${pageTitle} — ${SITE.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | ${SITE.name}`,
      description: entry.description,
      images: [absoluteUrl(SITE.logo)],
    },
  }
}

function buildServiceJsonLd(slug: string) {
  const service = getServiceBySlug(slug)
  const meta = SERVICE_METADATA[slug]
  if (!service || !meta) return null

  const serviceUrl = absoluteUrl(service.href)
  const organizationId = `${SITE.url}/#organization`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        name: service.name,
        serviceType: service.category,
        description: meta.description,
        url: serviceUrl,
        provider: {
          "@id": organizationId,
        },
        areaServed: {
          "@type": "Country",
          name: "Pakistan",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${serviceUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: absoluteUrl("/services"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: serviceUrl,
          },
        ],
      },
    ],
  }
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { slug } = await params
  const schema = buildServiceJsonLd(slug)

  let content: React.ReactNode
  switch (slug) {
    case "cinematography":
      content = <CinematographyPage />
      break
    case "cgi-animation":
      content = <CgiAnimationPage />
      break
    case "brand-design":
      content = <BrandDesignPage />
      break
    case "web-development":
      content = <WebDevelopmentPage />
      break
    case "pr-management":
      content = <PrManagementPage />
      break
    case "social-media":
      content = <SocialMediaPage />
      break
    case "dvc-marketing":
      content = <DvcMarketingPage />
      break
    default:
      notFound()
  }

  return (
    <>
      {schema && <JsonLd id={`service-schema-${slug}`} data={schema} />}
      {content}
    </>
  )
}
