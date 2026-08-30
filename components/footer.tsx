import Link from "next/link"

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <strong>ACHIDA</strong>
          <span>© {new Date().getFullYear()} Anirudh Chidambaram</span>
        </div>
        <nav className="footer-links" aria-label="External links">
          <Link href="https://github.com/RootSlayr" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/anirudh-chida/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </Link>
          <Link href="mailto:anirudh.chida@gmail.com">Email</Link>
        </nav>
      </div>
    </footer>
  )
}
