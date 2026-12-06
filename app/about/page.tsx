import type { Metadata } from "next"
import Image from "next/image"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { certifications, community, education, skills } from "@/components/site-data"

const description =
  "Meet Anirudh Chidambaram, a Monash University Master of Information Technology graduate working across AI systems, backend infrastructure, robotics, and embedded devices."

export const metadata: Metadata = {
  title: "About Anirudh Chidambaram",
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title: "About Anirudh Chidambaram | ACHIDA", description, url: "/about/" },
  twitter: { card: "summary_large_image", title: "About Anirudh Chidambaram | ACHIDA", description },
}

export default function AboutPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <header className="masthead">
          <div className="wrap">
            <h1>Electrical engineer turned AI engineer.</h1>
            <p className="deck">
              Based in Melbourne. Building agentic systems and production RAG on
              AWS, with a foundation in backend infrastructure, robotics firmware and
              electrical hardware.
            </p>
          </div>
        </header>
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="row">
              <h2>Background</h2>
              <div>
                <figure className="about-photo">
                  <Image
                    src="/images/me_at_f1.jpg"
                    alt="Anirudh Chidambaram at a Formula 1 event"
                    width={900}
                    height={1125}
                    sizes="(max-width: 56rem) 100vw, 22rem"
                  />
                  <figcaption>At a Formula 1 event.</figcaption>
                </figure>
                <div className="prose">
                  <p>
                    I studied electrical and electronics engineering, then spent
                    nearly three years on an electric Formula Bharat car designing and
                    simulating its circuits. My first jobs were an assembly line, then
                    robot firmware validation at Kawasaki, then production debugging
                    at Aera Technology, where a senior engineer left mid-project and I
                    learned to code properly by fixing what broke.
                  </p>
                  <p>
                    I finished a Master of Information Technology at Monash in 2025.
                    I now work as an AI &amp; Full-Stack Engineer at ROI.COM.AU Growth
                    Agency, where I built ContextIQ and own security and infrastructure
                    across more than 100 production sites.
                  </p>
                  <p>
                    Each move came from wanting to know how the next layer down
                    worked. That is also how I choose what to build.
                  </p>
                </div>
              </div>
            </div>
            <div className="row" role="group" aria-labelledby="education-heading">
              <h2 id="education-heading">Education</h2>
              <dl className="pairs">
                {education.map((item) => (
                  <div key={item.what}>
                    <dt>{item.period}</dt>
                    <dd>
                      {item.what}
                      <span>{item.where}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="row" role="group" aria-labelledby="skills-heading">
              <h2 id="skills-heading">Skills</h2>
              <dl className="pairs">
                {skills.map((group) => (
                  <div key={group.area}>
                    <dt>{group.area}</dt>
                    <dd>
                      <span>{group.items}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="row" role="group" aria-labelledby="certs-heading">
              <h2 id="certs-heading">Certifications</h2>
              <ul className="plain">
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="row" role="group" aria-labelledby="community-heading">
              <h2 id="community-heading">Community</h2>
              <dl className="pairs">
                {community.map((item) => (
                  <div key={item.where}>
                    <dt>{item.period}</dt>
                    <dd>
                      {item.what}
                      <span>{item.where}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="row" role="group" aria-labelledby="languages-heading">
              <h2 id="languages-heading">Languages</h2>
              <p className="prose">
                English (professional), Tamil (native), Hindi and German (limited working),
                Japanese (elementary).
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
