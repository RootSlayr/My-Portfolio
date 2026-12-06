import Image from "next/image"
import Link from "next/link"
import { ExperienceList } from "@/components/experience-list"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProjectEntry } from "@/components/project-entry"
import { projects } from "@/components/site-data"
import { Traces } from "@/components/traces"

const facts = [
  { label: "Now", value: "AI & Full-Stack Engineer, ROI.COM.AU Growth Agency" },
  { label: "Based in", value: "Melbourne, Australia" },
  { label: "Studied", value: "Monash (M.IT), PSG Tech (BE, Electrical and Electronics)" },
  { label: "Started in", value: "Electrical hardware and embedded robotics" },
]

export default function Home() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <section className="title-block on-field" aria-label="Introduction">
          <Traces />
          <div className="wrap">
            <div className="title-grid">
              <div>
                <h1>
                  <span>Anirudh</span>
                  <span>Chidambaram</span>
                </h1>
                <p className="role">AI &amp; Full-Stack Engineer</p>
                <p className="statement">
                  I build agentic and RAG systems, and keep more than 100 production sites
                  secure and running. Before that: robot firmware, backend
                  infrastructure and an electric race car.</p>
              </div>
              <figure className="portrait">
                <Image
                  src="/images/me.jpg"
                  alt="Anirudh Chidambaram outdoors in Melbourne"
                  width={720}
                  height={900}
                  priority
                  sizes="(max-width: 56rem) 16rem, 20rem"
                />
              </figure>
            </div>
            <ul className="facts">
              {facts.map((fact, i) => (
                <li key={fact.label} style={{ "--i": i } as React.CSSProperties}>
                  <dl style={{ margin: 0 }}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="work-heading">
          <div className="wrap">
            <div className="row">
              <h2 id="work-heading">Selected work</h2>
              <div>
                <div className="entries">
                  {projects.slice(0, 2).map((project) => (
                    <ProjectEntry project={project} key={project.title} />
                  ))}
                </div>
                <p className="more">
                  <Link href="/projects">All projects</Link>
                </p>
              </div>
            </div>

            <div className="row" role="group" aria-labelledby="experience-heading">
              <h2 id="experience-heading">Experience</h2>
              <ExperienceList />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
