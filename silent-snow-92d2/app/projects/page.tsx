import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { projects } from "@/components/site-data"

const description =
  "Selected projects by Anirudh Chidambaram across computer vision, full-stack software, embedded engineering, and AI product experiments."

export const metadata: Metadata = {
  title: "Projects Across Software, AI, and Hardware",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: { title: "Projects Across Software, AI, and Hardware | ACHIDA", description, url: "/projects/" },
  twitter: { card: "summary_large_image", title: "Projects Across Software, AI, and Hardware | ACHIDA", description },
}

const projectJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Projects by Anirudh Chidambaram",
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      ...(project.href ? { url: project.href } : {}),
    },
  })),
}

export default function ProjectsPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <header className="page-masthead">
          <div className="wrap">
            <span className="eyebrow">Project index</span>
            <h1>Systems built across software and hardware.</h1>
            <p className="page-deck">
              Product experiments, computer vision, full-stack software, and the
              electrical work that started the whole thing.
            </p>
          </div>
        </header>
        <section className="section" aria-label="Selected projects">
          <div className="wrap project-gallery">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-media">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={750}
                    priority={project.number === "01"}
                    sizes="(max-width: 760px) calc(100vw - 2rem), 38rem"
                  />
                </div>
                <div className="project-card-body">
                  <div className="project-card-topline">
                    <span className="eyebrow">{project.kind}</span>
                    <span className="work-number">{project.number}</span>
                  </div>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <div className="work-meta">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="link-row">
                    {project.href ? (
                      <Link
                        className="text-link"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open project <span aria-hidden="true">↗</span>
                      </Link>
                    ) : (
                      <span className="availability">Case study coming soon</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
