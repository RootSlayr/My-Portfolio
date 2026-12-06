"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

const pages = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
]

function NavItems() {
  const pathname = usePathname()
  return (
    <>
      {pages.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname.startsWith(link.href) ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </>
  )
}

export function Header() {
  const pathname = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    if (menu.current) menu.current.open = false
  }, [pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false
        menu.current.querySelector("summary")?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link href="/" className="wordmark" aria-label="ACHIDA home">
          ACHIDA
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavItems />
        </nav>
        <details className="nav-menu" ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            <NavItems />
          </nav>
        </details>
      </div>
    </header>
  )
}
