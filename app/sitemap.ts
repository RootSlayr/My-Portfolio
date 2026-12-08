import type { MetadataRoute } from "next"
import { getPosts } from "@/lib/writing"
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts()
  const routes = ["", "/about", "/projects", ...(posts.length ? ["/writing"] : [])]
  return [
    ...routes.map((route) => ({ url: `https://achida.net${route}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `https://achida.net/writing/${p.slug}`, lastModified: new Date(p.date) })),
  ]
}
