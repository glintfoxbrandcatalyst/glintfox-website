import { notFound } from "next/navigation"
import React from "react"
import CinematographyPage from "@/components/services/CinematographyPage"
import CgiAnimationPage from "@/components/services/CgiAnimationPage"
import BrandDesignPage from "@/components/services/BrandDesignPage"
import WebDevelopmentPage from "@/components/services/WebDevelopmentPage"
import PrManagementPage from "@/components/services/PrManagementPage"
import SocialMediaPage from "@/components/services/SocialMediaPage"
import VisualStorytellingPage from "@/components/services/VisualStorytellingPage"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return [
    { slug: "cinematography" },
    { slug: "cgi-animation" },
    { slug: "brand-design" },
    { slug: "web-development" },
    { slug: "pr-management" },
    { slug: "social-media" },
    { slug: "visual-storytelling" },
  ]
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const titles: Record<string, string> = {
    cinematography: "Cinematography & End-to-End Production",
    "cgi-animation": "CGI Animation & 3D Motion Design",
    "brand-design": "Branding & Visual Identity Design",
    "web-development": "High-Performance Website Development",
    "pr-management": "PR & Authority Media Management",
    "social-media": "Social Media Marketing & Platform Growth",
    "visual-storytelling": "Visual Storytelling & Narrative Design",
  }

  const title = titles[slug] || "Specialized Services"

  return {
    title: `${title} | Glintfox Brand Catalyst`,
    description: `Discover how our premium, data-backed ${title.toLowerCase()} can elevate your brand equity, scale acquisitions, and command industry authority.`,
  }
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
    case "visual-storytelling":
      return <VisualStorytellingPage />
    default:
      notFound()
  }
}
