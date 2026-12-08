import type { Metadata } from "next"
import { Reveal, Sleeve } from "@/components/story/motion"
import { ProjectGrid } from "@/components/story/project-grid"

const description =
  "Seven project stories by Anirudh Chidambaram, from production RAG on AWS to computer vision and electric race-car circuits."

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: { title: "Projects | ACHIDA", description, url: "/projects/" },
  twitter: { card: "summary_large_image", title: "Projects | ACHIDA", description },
}

export default function ProjectsPage() {
  return (
    <main id="main-content" data-owner="Projects">
      <section className="chapter" data-chapter="Projects">
        <div className="inner">
          <Sleeve as="h1" wire="backend">
            Project stories
          </Sleeve>
          <Reveal>
            <p className="lede" style={{ marginTop: 0 }}>
              Each connector opens one story: what it is, how it works, and what it was built with. Wire colour is
              the layer the project lives in.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="chapter band" data-chapter="Connectors">
        <div className="inner">
          <ProjectGrid />
        </div>
      </section>
    </main>
  )
}
