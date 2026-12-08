import fs from "node:fs"
import path from "node:path"
import { marked } from "marked"
import type { Layer } from "@/components/site-data"

// Posts are Markdown files in content/writing/. See content/writing/README.md.
const DIR = path.join(process.cwd(), "content", "writing")

export type Post = {
  slug: string
  title: string
  date: string // ISO, YYYY-MM-DD
  summary: string
  layer: Layer | "contact"
  tags: string[]
  minutes: number
  html: string
}

const LAYERS = ["hardware", "firmware", "backend", "ai", "contact"]

function parse(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  if (!m) return { meta, body: raw }
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":")
    if (i < 1) continue
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "")
  }
  return { meta, body: m[2] }
}

function load(file: string): Post | null {
  const slug = file.replace(/\.md$/, "")
  const { meta, body } = parse(fs.readFileSync(path.join(DIR, file), "utf8"))
  if (meta.draft === "true" && process.env.NODE_ENV === "production") return null
  if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? "")) {
    throw new Error(`content/writing/${file}: front-matter needs a title and a date (YYYY-MM-DD)`)
  }
  const words = body.split(/\s+/).filter(Boolean).length
  const layer = LAYERS.includes(meta.layer) ? (meta.layer as Post["layer"]) : "contact"
  return {
    slug,
    title: meta.title,
    date: meta.date,
    summary: meta.summary ?? "",
    layer,
    tags: (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    minutes: Math.max(1, Math.round(words / 220)),
    html: marked.parse(body, { gfm: true, async: false }) as string,
  }
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return []
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    .map(load)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
