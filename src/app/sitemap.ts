import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/portfolio`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/diagnostico-digital`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]
}
