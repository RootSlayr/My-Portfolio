import type { Metadata } from "next"
import Link from "next/link"
import { Reveal, Sleeve } from "@/components/story/motion"

const description = "Prototypes, tools and hardware experiments by Anirudh Chidambaram. Nothing is published here yet."

export const metadata: Metadata = {
  title: "Lab",
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: "/lab/" },
  openGraph: { title: "Lab | ACHIDA", description, url: "/lab/" },
  twitter: { card: "summary_large_image", title: "Lab | ACHIDA", description },
}

export default function Page() {
  return (
    <main id="main-content" data-owner="Lab" style={{ minHeight: "100svh" }}>
      <section className="chapter" data-chapter="Lab">
        <div className="inner">
          <Sleeve as="h1" wire="firmware">
            Workbench empty
          </Sleeve>
          <Reveal>
            <p className="lede" style={{ marginTop: 0 }}>
              Prototypes, small tools and hardware experiments will land here once they are useful.
            </p>
            <div className="hero-actions" style={{ paddingInline: 0 }}>
              <Link className="tag red" href="/projects/">
                Read the project stories
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
