import type { Metadata } from "next"
import Image from "next/image"
import { certifications, community, education, skills } from "@/components/site-data"
import { Reveal, Sleeve } from "@/components/story/motion"

const description =
  "Anirudh Chidambaram is an AI and full-stack engineer in Melbourne who started in electrical engineering and motorsport and moved through robot firmware and backend infrastructure."

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title: "About | ACHIDA", description, url: "/about/" },
  twitter: { card: "summary_large_image", title: "About | ACHIDA", description },
}

export default function AboutPage() {
  return (
    <main id="main-content" data-owner="About">
      <section className="chapter" data-chapter="About">
        <div className="inner about-split">
          <Reveal>
            <div className="portrait">
              <Image src="/images/me.jpg" alt="Anirudh Chidambaram" width={720} height={900} sizes="(max-width: 900px) 100vw, 30rem" />
            </div>
          </Reveal>
          <div>
            <Sleeve as="h1" wire="ai">
              An engineer
            </Sleeve>
            <Reveal>
              <div className="prose">
                <p>
                  I am Anirudh, an AI and full-stack engineer in Melbourne. I build production AI systems at
                  ROI.COM.AU Growth Agency, and I started in electrical engineering and motorsport, then moved
                  through robot firmware and backend infrastructure.
                </p>
                <p>
                  I care about systems that keep working outside the demo: useful interfaces, observable
                  infrastructure, constrained hardware, and software that survives untidy inputs.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="chapter band" data-chapter="Toolkit">
        <div className="inner">
          <Sleeve wire="backend">The toolkit</Sleeve>
          <table className="ledger">
            <caption className="sr-only">Skills by area</caption>
            <tbody>
              {skills.map((s) => (
                <tr key={s.area}>
                  <th scope="row">{s.area}</th>
                  <td>{s.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="chapter" data-chapter="Record">
        <div className="inner">
          <Sleeve wire="ai">The record</Sleeve>
          <table className="ledger">
            <caption className="sr-only">Education, certifications and community</caption>
            <tbody>
              {education.map((e) => (
                <tr key={e.what}>
                  <th scope="row">{e.period}</th>
                  <td>
                    <strong>{e.what}</strong>
                    <span>{e.where}</span>
                  </td>
                </tr>
              ))}
              {community.map((c) => (
                <tr key={c.what + c.where}>
                  <th scope="row">{c.period}</th>
                  <td>
                    <strong>{c.what}</strong>
                    <span>{c.where}</span>
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row">Certified</th>
                <td>{certifications.join(" · ")}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
