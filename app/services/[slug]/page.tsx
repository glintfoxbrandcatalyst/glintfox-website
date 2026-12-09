import { notFound } from "next/navigation"
import React from "react"
import CinematographyPage from "@/components/services/CinematographyPage"
import CgiAnimationPage from "@/components/new-services/CgiAnimationPage"
import BrandDesignPage from "@/components/new-services/BrandDesignPage"
import WebDevelopmentPage from "@/components/new-services/WebDevelopmentPage"
import PrManagementPage from "@/components/new-services/PrManagementPage"
import SocialMediaPage from "@/components/new-services/SocialMediaPage"
import DvcMarketingPage from "@/components/new-services/DvcMarketingPage"
import cinematographyContent from "@/content/services/cinematography.json"
import cgiAnimationContent from "@/content/services/cgi-animation.json"
import brandDesignContent from "@/content/services/brand-design.json"
import webDevelopmentContent from "@/content/services/web-development.json"
import prManagementContent from "@/content/services/pr-management.json"
import socialMediaContent from "@/content/services/social-media.json"
import dvcMarketingContent from "@/content/services/dvc-marketing.json"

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
  "visual-storytelling": dvcMarketingContent.metadata,
}

export async function generateStaticParams() {
  return [
    { slug: "cinematography" },
    { slug: "cgi-animation" },
    { slug: "brand-design" },
    { slug: "web-development" },
    { slug: "pr-management" },
    { slug: "social-media" },
    { slug: "dvc-marketing" },
  ]
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  return (
    SERVICE_METADATA[slug] ?? {
      title: "Specialized Services | Glintfox Brand Catalyst",
      description:
        "Discover how our premium, data-backed services can elevate your brand equity, scale acquisitions, and command industry authority.",
    }
  )
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { slug } = await params

  switch (slug) {
    case "cinematography":
      return <CinematographyPage />
    case "cgi-animation":
      return <CgiAnimationPage />
    case "brand-design":
      return <BrandDesignPage />
    case "web-development":
      return <WebDevelopmentPage />
    case "pr-management":
      return <PrManagementPage />
    case "social-media":
      return <SocialMediaPage />
    case "dvc-marketing":
    case "visual-storytelling":
      return <DvcMarketingPage />
    default:
      notFound()
  }
}
