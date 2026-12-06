import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

const description =
  "Prototypes, tools, and hardware experiments by Anirudh Chidambaram. Nothing is published here yet."

export const metadata: Metadata = {
  title: "Lab",
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: "/lab/" },
  openGraph: { title: "Lab | ACHIDA", description, url: "/lab/" },
  twitter: { card: "summary_large_image", title: "Lab | ACHIDA", description },
}

export default function LabPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <header className="masthead">
          <div className="wrap">
            <h1>Lab</h1>
            <p className="deck">Prototypes, small tools and hardware experiments will be posted here once they are worth reading. Nothing yet.</p>
          </div>
        </header>
      </main>
      <Footer />
    </div>
  )
}
