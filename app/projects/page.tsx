import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProjectEntry } from "@/components/project-entry"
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
        <header className="masthead">
          <div className="wrap">
            <h1>Things I built, and how they work.</h1>
            <p className="deck">
              Production AI, computer vision, a booking platform and an electric race
              car. Where there is a public link, the title opens it.
            </p>
          </div>
        </header>
        <section className="section" style={{ paddingTop: 0 }} aria-label="Projects">
          <div className="wrap">
            <div className="row">
              <h2>Projects</h2>
              <div className="entries">
                {projects.map((project) => (
                  <ProjectEntry project={project} key={project.title} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
