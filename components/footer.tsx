import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="mono text-[0.65rem] tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} — ANIRUDH CHIDAMBARAM. ALL RIGHTS RESERVED.
      </p>

      <div className="flex items-center gap-8">
        <Link
          href="https://github.com/RootSlayr"
          target="_blank"
          rel="noopener noreferrer"
          className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
        >
          GH
        </Link>
        <Link
          href="https://www.linkedin.com/in/anirudh-chida/"
          target="_blank"
          rel="noopener noreferrer"
          className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
        >
          LI
        </Link>
        <Link
          href="https://www.instagram.com/anirudhan.me?igsh=bjd2azg2eGNyejRs"
          target="_blank"
          rel="noopener noreferrer"
          className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
        >
          IG
        </Link>
      </div>
    </footer>
  )
}
