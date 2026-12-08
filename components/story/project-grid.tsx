import Link from "next/link"
import type { CSSProperties } from "react"
import { projects, projectSlug } from "@/components/site-data"
import { Arrow } from "@/components/story/art"
import { Reveal } from "@/components/story/motion"
import { wireVar } from "@/components/story/wire"

const layerTitle = { hardware: "Hardware", firmware: "Firmware", backend: "Backend", ai: "AI" } as const

// Each project is a connector plate with its layer's wire running out of it.
export function ProjectGrid() {
  return (
    <div className="conns">
      {projects.map((project, i) => {
        const slug = projectSlug(project.title)
        return (
          <Reveal key={slug} className="conn" delay={(i % 2) * 0.08}>
            <div style={{ "--wire": wireVar(project.layer) } as CSSProperties}>
              <Link href={`/projects/${slug}/`} aria-label={`${project.title}: read the story`}>
                <div>
                  <h3>{project.title}</h3>
                  <span className="kind">{project.kind}</span>
                </div>
                <span className="go" aria-hidden="true">
                  <span>
                    Open story
                    <Arrow />
                  </span>
                  <span className="layer-tag">{layerTitle[project.layer]}</span>
                </span>
              </Link>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
