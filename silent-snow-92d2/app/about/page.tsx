import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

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
        <header className="page-masthead">
          <div className="wrap">
            <span className="eyebrow">About Anirudh</span>
            <h1>One engineer, several layers of the stack.</h1>
            <p className="page-deck">
              From circuit boards and robot firmware to backend infrastructure and
              production AI.
            </p>
          </div>
        </header>
        <section className="section">
          <div className="wrap about-layout">
            <figure className="about-image">
              <Image
                src="/images/me_at_f1.jpg"
                alt="Anirudh Chidambaram at a Formula 1 event"
                width={900}
                height={1125}
                sizes="(max-width: 760px) calc(100vw - 2rem), 38vw"
              />
              <figcaption className="portrait-note">
                <span>Hardware has opinions too.</span>
              </figcaption>
            </figure>
            <div className="about-copy">
              <h2>I like the point where the diagram meets reality.</h2>
              <p>
                I am Anirudh, an engineer in Melbourne working across artificial
                intelligence, software systems, embedded devices, and electrical
                engineering.
              </p>
              <p>
                I completed a Master of Information Technology at Monash University
                in 2025. Before that, I started in electrical engineering and
                motorsport, moved through robot firmware and backend infrastructure,
                then landed in production AI. That route was less of a master plan and
                more of a refusal to stop asking how the next layer worked.
              </p>
              <p>
                I currently work as an AI Developer at ROI Growth Agency. My work
                covers production RAG systems on AWS and the infrastructure and
                integrations around them.
              </p>
              <p>
                I care about systems that keep working outside the demo: useful
                interfaces, observable infrastructure, constrained hardware, and
                software that survives untidy inputs.
              </p>
              <div className="link-row">
                <Link
                  className="text-link"
                  href="https://www.linkedin.com/in/anirudh-chida/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  className="text-link"
                  href="https://github.com/RootSlayr"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </Link>
                <Link className="text-link" href="mailto:anirudh.chida@gmail.com">
                  Email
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
