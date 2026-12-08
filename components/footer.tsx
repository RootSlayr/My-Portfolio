import Link from "next/link"
import { contact } from "@/components/site-data"
import { Arrow } from "@/components/story/art"
import { Reveal, Sleeve } from "@/components/story/motion"

export function Footer() {
  return (
    <footer id="contact" className="close" data-chapter="Contact">
      <div className="inner">
        <Sleeve wire="contact">Contact</Sleeve>
        <Reveal>
          <div>
            <Link className="close-mail" href={contact.linkedin} target="_blank" rel="noreferrer">
              Message me on LinkedIn
              <Arrow dir="up-right" />
              <span className="sr-only"> (opens in new tab)</span>
            </Link>
          </div>
          <nav className="close-links" aria-label="Profiles">
            <Link className="tag" href={contact.github} target="_blank" rel="noreferrer">
              GitHub<span className="sr-only"> (opens in new tab)</span>
            </Link>
          </nav>
          <p className="close-small">© 2026 Anirudh Chidambaram · ACHIDA · Melbourne</p>
        </Reveal>
      </div>
    </footer>
  )
}
