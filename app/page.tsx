import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { experience, projects } from "@/components/site-data"

export default function Home() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-intro">
              <span className="eyebrow">Melbourne-based engineer</span>
              <h1 className="hero-name">
                Anirudh <span>Chidambaram.</span>
              </h1>
              <p className="hero-role">Engineer · Builder · Researcher</p>
              <p className="hero-statement">
                I build systems in software, at the edge, and in the physical world.
              </p>
              <div className="hero-links">
                <Link className="button button-solid" href="/projects">
                  See the work <span aria-hidden="true">↗</span>
                </Link>
                <Link className="button" href="/about">
                  About Anirudh
                </Link>
              </div>
            </div>
            <figure className="hero-portrait">
              <Image
                className="hero-photo"
                src="/images/me.jpg"
                alt="Anirudh Chidambaram outdoors in Melbourne"
                width={720}
                height={900}
                priority
                sizes="(max-width: 760px) calc(100vw - 2.75rem), (max-width: 1200px) 48vw, 592px"
              />
              <figcaption className="portrait-note">
                <span>AI systems ↔ embedded systems</span>
                <span>Melbourne, AU</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="selected-work-heading">
          <div className="wrap">
            <div className="section-intro">
              <h2 id="selected-work-heading">Selected work</h2>
              <p>
                Software, computer vision, and electrical systems. The diagrams are
                tidy. The debugging rarely is.
              </p>
            </div>
            <div className="work-list">
              {projects.map((project) => (
                <article className="work-row" key={project.number}>
                  <span className="work-number">{project.number}</span>
                  <div>
                    <h3>
                      {project.href ? (
                        <Link
                          className="project-title-link"
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {project.title} <span aria-hidden="true">↗</span>
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <span className="eyebrow">{project.kind}</span>
                    {!project.href && <div className="availability">Case study coming soon</div>}
                  </div>
                  <p>{project.description}</p>
                  <div className="work-meta">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="link-row">
              <Link className="text-link" href="/projects">
                View the project index <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="experience-heading">
          <div className="wrap">
            <div className="section-intro">
              <h2 id="experience-heading">Experience</h2>
              <p>
                Electrical engineering, embedded systems, backend infrastructure,
                and production AI.
              </p>
            </div>
            <div className="detail-list">
              {experience.map((item) => (
                <article className="detail-row" key={`${item.company}-${item.period}`}>
                  <span className="detail-label">{item.period}</span>
                  <div>
                    <h3>
                      {item.company} <span>{item.role}</span>
                    </h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="more-heading">
          <div className="wrap compact-callout">
            <h2 className="callout-title" id="more-heading">
              Notes and experiments are brewing.
            </h2>
            <div>
              <p>
                Writing and lab entries will appear when they are useful enough to
                share. Until then, the project index has the working systems.
              </p>
              <div className="link-row">
                <Link className="text-link" href="/writing">
                  Writing: coming soon
                </Link>
                <Link className="text-link" href="/lab">
                  Lab: coming soon
                </Link>
                <Link className="text-link" href="mailto:anirudh.chida@gmail.com">
                  Email Anirudh
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
