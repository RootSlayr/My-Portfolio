import Link from "next/link"

const links = [
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/writing" },
  { label: "Lab", href: "/lab" },
  { label: "About", href: "/about" },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link href="/" className="wordmark" aria-label="ACHIDA home">
          ACHIDA<span aria-hidden="true">.net</span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <details className="nav-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link
              href="https://github.com/RootSlayr"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </details>
      </div>
    </header>
  )
}
