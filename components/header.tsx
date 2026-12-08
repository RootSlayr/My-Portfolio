"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Header() {
  const pathname = usePathname()
  const links = [
    { label: "Achida", href: "/", match: (p: string) => p === "/" },
    { label: "Projects", href: "/projects/", match: (p: string) => p.startsWith("/projects") },
    { label: "Writing", href: "/writing/", match: (p: string) => p.startsWith("/writing") },
    { label: "About", href: "/about/", match: (p: string) => p.startsWith("/about") },
  ]
  return (
    <header className="site-header">
      <nav className="tags" aria-label="Primary navigation">
        {links.map((l) => (
          <Link
            key={l.href}
            className="tag"
            href={l.href}
            aria-current={l.match(pathname) ? "page" : undefined}
            aria-label={l.label === "Achida" ? "ACHIDA home" : undefined}
          >
            {l.label}
          </Link>
        ))}
        <a className="tag tag-end" href="#contact">
          Contact
        </a>
      </nav>
    </header>
  )
}
