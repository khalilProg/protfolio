import type { MetadataRoute } from "next"
import { profile, projects } from "@/lib/data"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url },
    ...projects.map((project) => ({ url: `${profile.url}/projects/${project.slug}` })),
  ]
}
