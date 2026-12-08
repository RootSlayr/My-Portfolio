import type { Metadata } from "next"
import Link from "next/link"
import type { CSSProperties } from "react"
import { Arrow } from "@/components/story/art"
import { Reveal, Sleeve } from "@/components/story/motion"
import { wireVar } from "@/components/story/wire"
import { formatDate, getPosts } from "@/lib/writing"

const description = "Technical writing by Anirudh Chidambaram on production AI, RAG and agent systems, and the cloud infrastructure around them."

export function generateMetadata(): Metadata {
  const hasPosts = getPosts().length > 0
  return {
    title: "Writing",
    description,
    robots: hasPosts ? undefined : { index: false, follow: true },
    alternates: { canonical: "/writing/" },
    openGraph: { title: "Writing | ACHIDA", description, url: "/writing/" },
    twitter: { card: "summary_large_image", title: "Writing | ACHIDA", description },
  }
}

export default function WritingPage() {
  const posts = getPosts()
  return (
    <main id="main-content" data-owner="Writing" style={{ minHeight: "100svh" }}>
      <section className="chapter" data-chapter="Writing">
        <div className="inner">
          <Sleeve as="h1" wire="ai">
            {posts.length ? "Writing" : "Nothing yet"}
          </Sleeve>
          {posts.length === 0 ? (
            <Reveal>
              <p className="lede" style={{ marginTop: 0 }}>
                Notes on building production AI, from retrieval and agents to the infrastructure that keeps them running, will appear here.
              </p>
              <div className="hero-actions" style={{ paddingInline: 0 }}>
                <Link className="tag red" href="/projects/">
                  Read the project stories
                </Link>
              </div>
            </Reveal>
          ) : (
            <ol className="posts">
              {posts.map((post, i) => (
                <Reveal key={post.slug} delay={Math.min(i, 4) * 0.06}>
                  <li className="post" style={{ "--wire": wireVar(post.layer) } as CSSProperties}>
                    <Link href={`/writing/${post.slug}/`}>
                      <div className="post-meta">
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                        <span>{post.minutes} min read</span>
                      </div>
                      <h2>{post.title}</h2>
                      {post.summary && <p>{post.summary}</p>}
                      <span className="go" aria-hidden="true">
                        <span>
                          Read
                          <Arrow />
                        </span>
                      </span>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ol>
          )}
        </div>
      </section>
    </main>
  )
}
