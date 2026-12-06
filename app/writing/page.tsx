import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

const description =
  "Technical writing by Anirudh Chidambaram on production systems, robotics, embedded work, and edge AI. Nothing is published yet."

export const metadata: Metadata = {
  title: "Writing",
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: "/writing/" },
  openGraph: { title: "Writing | ACHIDA", description, url: "/writing/" },
  twitter: { card: "summary_large_image", title: "Writing | ACHIDA", description },
}

export default function WritingPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <header className="masthead">
          <div className="wrap">
            <h1>Writing</h1>
            <p className="deck">Notes on production systems, robotics and embedded work will be posted here. Nothing yet.</p>
          </div>
        </header>
      </main>
      <Footer />
    </div>
  )
}
