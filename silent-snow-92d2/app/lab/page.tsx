import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

const description =
  "The future home of prototypes, edge AI experiments, visual tests, tiny tools, and hardware work by Anirudh Chidambaram."

export const metadata: Metadata = {
  title: "The Engineering Lab: Coming Soon",
  description,
  alternates: { canonical: "/lab/" },
  openGraph: { title: "The Engineering Lab: Coming Soon | ACHIDA", description, url: "/lab/" },
  twitter: { card: "summary_large_image", title: "The Engineering Lab: Coming Soon | ACHIDA", description },
}

export default function LabPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <header className="page-masthead">
          <div className="wrap">
            <span className="eyebrow">Lab</span>
            <h1>The workbench is being wired.</h1>
            <p className="page-deck">
              A future home for prototypes, small tools, hardware experiments, and
              ideas that are useful before they are polished.
            </p>
          </div>
        </header>
        <section className="section">
          <div className="wrap lab-layout">
            <div className="lab-bench" aria-hidden="true">
              <span>No live experiments yet</span>
            </div>
            <div className="lab-copy">
              <span className="eyebrow">Current status</span>
              <h2>Coming soon</h2>
              <p>
                The lab will hold AI experiments, visual tests, tiny tools, and
                hardware work that does not need a full case study.
              </p>
              <p>There is nothing to click yet. New experiments will appear here.</p>
              <div className="link-row">
                <Link className="text-link" href="/projects">
                  See finished work <span aria-hidden="true">↗</span>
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
