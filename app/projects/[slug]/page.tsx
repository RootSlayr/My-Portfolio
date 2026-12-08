import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { CSSProperties } from "react"
import { projects, projectSlug } from "@/components/site-data"
import { Arrow } from "@/components/story/art"
import { FlowLanes } from "@/components/story/flow-lanes"
import { Reveal, Sleeve, WireRun } from "@/components/story/motion"
import { wireVar } from "@/components/story/wire"

type Params = { slug: string }

const layerTitle = { hardware: "Hardware", firmware: "Firmware", backend: "Backend", ai: "AI" } as const

export function generateStaticParams() {
  return projects.map((p) => ({ slug: projectSlug(p.title) }))
}

const find = (slug: string) => projects.findIndex((p) => projectSlug(p.title) === slug)

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const i = find(slug)
  if (i < 0) return {}
  const p = projects[i]
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: { title: `${p.title} | ACHIDA`, description: p.description, url: `/projects/${slug}/` },
  }
}

export default async function ProjectStory({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const i = find(slug)
  if (i < 0) notFound()
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  const nextSlug = projectSlug(next.title)

  const [first, ...rest] = p.description.split(/(?<=\.)\s+/)
  const rows: { signal: string; value: string; small?: boolean }[] = [
    { signal: "Type", value: p.kind.split(",")[0] },
    ...(p.period ? [{ signal: "Period", value: p.period.replace("–", "—") }] : []),
    { signal: "Status", value: p.href ? "Live" : (p.status ?? "In development") },
    ...(p.built ? [{ signal: "Built with", value: p.built, small: true }] : []),
  ]
  const longest = Math.max(...p.title.split(/\s+/).map((w) => w.length))

  return (
    <main
      id="main-content"
      data-owner={p.title}
      style={{ "--wire": wireVar(p.layer) } as CSSProperties}
    >
      <section className="chapter story-hero" data-chapter="Project">
        <div className="inner" style={{ "--chars": longest } as CSSProperties}>
          <Sleeve as="h1" wire={p.layer}>
            {p.title}
          </Sleeve>
          <Reveal>
            <p className="story-kind">{p.kind}</p>
          </Reveal>
          <div className="run-head story-run" aria-hidden="true">
            <span className="run-label">{layerTitle[p.layer]}</span>
            <WireRun />
            <span className="run-end" />
          </div>
        </div>
      </section>

      <section className="chapter band" data-chapter="Overview">
        <div className="inner">
          <Sleeve wire={p.layer}>Overview</Sleeve>
          <div className="signal">
            <Reveal>
              <dl className="pinout">
                {rows.map((r, n) => (
                  <div key={r.signal} style={{ "--c": "var(--wire)" } as CSSProperties}>
                    <span className="pn">P{n + 1}</span>
                    <dt>{r.signal}</dt>
                    <dd className={r.small ? "small" : undefined}>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="statement" style={{ maxWidth: "26ch" }}>
                {first}
              </h2>
              {rest.length > 0 && <p className="lede">{rest.join(" ")}</p>}
              {p.href && (
                <div className="hero-actions" style={{ paddingInline: 0 }}>
                  <a className="tag red" href={p.href} target="_blank" rel="noreferrer">
                    Open the live project
                    <Arrow dir="up-right" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {p.flow && (
        <section className="chapter" data-chapter="Flow">
          <div className="inner">
            <Sleeve wire={p.layer}>Flow</Sleeve>
            <FlowLanes flow={p.flow} wire={p.layer} />
          </div>
        </section>
      )}

      {p.image && (
        <section className="chapter band" data-chapter="Screens">
          <div className="inner">
            <Sleeve wire={p.layer}>Screens</Sleeve>
            <Reveal className="shot">
              <Image src={p.image} alt={p.imageAlt ?? p.title} width={1200} height={750} sizes="(max-width: 900px) 100vw, 60rem" />
            </Reveal>
          </div>
        </section>
      )}

      <section className="chapter" data-chapter="Next project">
        <div className="inner">
          <Link className="mate" href={`/projects/${nextSlug}/`}>
            <span className="conn-card">
              <span className="label">Next project</span>
              <span className="title">
                {next.title}
                <Arrow />
              </span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  )
}
