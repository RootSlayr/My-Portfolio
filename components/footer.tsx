import Link from "next/link"
import { contact } from "@/components/site-data"

export function Footer() {
  return (
    <footer className="close on-field">
      <div className="wrap close-grid">
        <h2>Contact</h2>
        <div>
          <Link className="close-mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </Link>
          <nav className="close-links" aria-label="Profiles">
            <Link href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn<span className="sr-only"> (opens in new tab)</span>
            </Link>
            <Link href={contact.github} target="_blank" rel="noreferrer">
              GitHub<span className="sr-only"> (opens in new tab)</span>
            </Link>
          </nav>
        </div>
        <p className="close-small">© 2026 Anirudh Chidambaram · ACHIDA · Melbourne</p>
      </div>
    </footer>
  )
}
