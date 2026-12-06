import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function NotFound() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <header className="masthead">
          <div className="wrap">
            <h1>No page at this address.</h1>
            <p className="deck">
              <Link href="/">Go to the home page</Link> or{" "}
              <Link href="/projects">see the projects</Link>.
            </p>
          </div>
        </header>
      </main>
      <Footer />
    </div>
  )
}
