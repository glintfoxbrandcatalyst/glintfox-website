import type { MetadataRoute } from "next"
import { SITE, absoluteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/services"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/our-story"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]

  const servicePages: MetadataRoute.Sitemap = SITE.services.map((service) => ({
    url: absoluteUrl(service.href),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }))

  return [...staticPages, ...servicePages]
}
