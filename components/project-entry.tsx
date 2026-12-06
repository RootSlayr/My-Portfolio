import Image from "next/image"
import Link from "next/link"
import { FlowDiagram } from "@/components/flow"
import type { Project } from "@/components/site-data"

export function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="entry">
      <div>
        <h3>
          {project.href ? (
            <Link href={project.href} target="_blank" rel="noreferrer">
              {project.title}
              <span className="sr-only"> (opens in new tab)</span>
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="entry-kind">
          {project.kind}
          {!project.href && <> · {project.status ?? "No public link yet"}</>}
        </p>
      </div>
      <p className="lede">{project.description}</p>
      {project.flow && <FlowDiagram flow={project.flow} title={project.title} />}
      {project.image && (
        <div className="entry-image">
          <Image
            src={project.image}
            alt={project.imageAlt ?? ""}
            width={800}
            height={500}
            sizes="(max-width: 56rem) 100vw, 34rem"
          />
        </div>
      )}
      <dl className="built">
        <dt>Built with</dt>
        <dd>{project.built}</dd>
      </dl>
    </article>
  )
}
