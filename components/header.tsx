"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "PERSONAL", href: "#whoami" },
  { label: "CONTACT", href: "#contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="px-6 md:px-12 flex h-12 items-center justify-between">
        <Link href="/" className="mono text-sm font-bold tracking-widest text-foreground">
          AC://
        </Link>

        <nav className="hidden md:flex gap-8">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col px-6 py-6 gap-5">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
