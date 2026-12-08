import type { CSSProperties } from "react"
import { experience, layers } from "@/components/site-data"
import { HeroHarness } from "@/components/story/hero-harness"
import { Reveal, Sleeve } from "@/components/story/motion"
import { PinnedLayers, PinnedMoments } from "@/components/story/pinned"
import { ProjectGrid } from "@/components/story/project-grid"
import { wireVar } from "@/components/story/wire"

const moments = [...experience].reverse()

const pinout = [
  { pin: "P1", signal: "Focus", value: "AI on Prod", wire: "ai" },
  { pin: "P2", signal: "Now", value: "ROI.COM.AU Growth Agency", wire: "backend" },
  { pin: "P3", signal: "Based", value: "Melbourne", wire: "firmware" },
  { pin: "P4", signal: "Timeline", value: "2019 — now", wire: "hardware" },
] as const

export default function Home() {
  return (
    <main id="main-content" data-owner="Anirudh Chidambaram">
      <section className="chapter hero" data-chapter="Harness">
        <HeroHarness />
        <div className="hero-actions">
          <a className="tag red" href="#signal">
            Trace the harness
          </a>
        </div>
      </section>

      <section id="signal" className="chapter" data-chapter="Signal">
        <div className="inner">
          <Sleeve wire="hardware">The signal</Sleeve>
          <div className="signal">
            <Reveal>
              <dl className="pinout">
                {pinout.map((row) => (
                  <div key={row.pin} style={{ "--c": wireVar(row.wire) } as CSSProperties}>
                    <span className="pn">{row.pin}</span>
                    <dt>{row.signal}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="statement">I like the point where the diagram meets reality.</h2>
              <p className="lede">
                I build production AI systems at ROI.COM.AU Growth Agency: agentic and RAG pipelines on AWS that run
                unattended. I started in electrical engineering and motorsport, then moved through robot firmware and
                backend infrastructure, so I know how the stack works all the way down to the hardware.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="layers" className="chapter band" data-chapter="Layers">
        <PinnedLayers items={layers} />
      </section>

      <section id="moments" className="chapter" data-chapter="Moments">
        <PinnedMoments items={moments} />
      </section>

      <section className="chapter band" data-chapter="Projects">
        <div className="inner">
          <Sleeve wire="contact">Projects</Sleeve>
          <ProjectGrid />
        </div>
      </section>
    </main>
  )
}
