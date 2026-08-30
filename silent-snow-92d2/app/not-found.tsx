import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function NotFound() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content" className="not-found-layout">
        <div className="wrap">
          <h1>404</h1>
          <h2>This route is not wired.</h2>
          <p>
            The page does not exist, but the rest of the site is behaving itself.
          </p>
          <div className="link-row">
            <Link className="button button-solid" href="/">
              Return home
            </Link>
            <Link className="text-link" href="/projects">
              Browse projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
