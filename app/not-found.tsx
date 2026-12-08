import Link from "next/link"
import { Reveal, Sleeve } from "@/components/story/motion"

export default function NotFound() {
  return (
    <main id="main-content" data-owner="404" style={{ minHeight: "100svh" }}>
      <section className="chapter" data-chapter="404">
        <div className="inner">
          <Sleeve as="h1" wire="hardware">
            Open circuit
          </Sleeve>
          <Reveal>
            <p className="lede" style={{ marginTop: 0 }}>
              That page does not exist. The rest of the harness is behaving itself.
            </p>
            <div className="hero-actions" style={{ paddingInline: 0 }}>
              <Link className="tag red" href="/">
                Return home
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
