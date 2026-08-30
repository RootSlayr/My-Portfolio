import type { MetadataRoute } from "next"
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/projects", "/writing", "/lab"]
  return routes.map((route) => ({ url: `https://achida.net${route}`, lastModified: new Date() }))
}
