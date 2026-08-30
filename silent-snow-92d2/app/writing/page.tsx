import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

const description =
  "Technical writing from Anirudh Chidambaram on local AI, edge inference, constrained hardware, and production systems. Articles are coming soon."

export const metadata: Metadata = {
  title: "Technical Writing: Coming Soon",
  description,
  alternates: { canonical: "/writing/" },
  openGraph: { title: "Technical Writing: Coming Soon | ACHIDA", description, url: "/writing/" },
  twitter: { card: "summary_large_image", title: "Technical Writing: Coming Soon | ACHIDA", description },
}

export default function WritingPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <header className="page-masthead">
          <div className="wrap">
            <span className="eyebrow">Writing</span>
            <h1>Technical notes are coming soon.</h1>
            <p className="page-deck">
              Clear explanations from the messy stretch between an idea and a system
              that works.
            </p>
          </div>
        </header>
        <section className="section">
          <div className="wrap coming-layout">
            <div className="coming-mark" aria-hidden="true">
              <span className="eyebrow">Draft queue</span>
              <strong>Coming soon.</strong>
            </div>
            <div className="coming-copy">
              <h2>What will live here</h2>
              <p>
                Technical articles, project write-ups, engineering notes, and the
                occasional essay. I am keeping the shelf empty until the first pieces
                are ready to publish.
              </p>
              <ul className="topic-list">
                <li>Useful AI at the edge</li>
                <li>Small models on constrained hardware</li>
                <li>Engineering notes from robotics and embedded systems</li>
                <li>What production teaches you after the demo</li>
              </ul>
              <div className="link-row">
                <Link className="text-link" href="/projects">
                  Browse projects instead <span aria-hidden="true">↗</span>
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
