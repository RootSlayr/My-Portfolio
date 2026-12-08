import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { CSSProperties } from "react"
import { Arrow } from "@/components/story/art"
import { Reveal, Sleeve } from "@/components/story/motion"
import { wireVar } from "@/components/story/wire"
import { formatDate, getPosts } from "@/lib/writing"

type Params = { slug: string }

export function generateStaticParams() {
  // A static export needs at least one path. With no posts yet, emit one inert
  // placeholder that renders the 404 and is never linked or listed.
  const posts = getPosts()
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_none" }]
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPosts().find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.summary || undefined,
    alternates: { canonical: `/writing/${slug}/` },
    openGraph: {
      title: `${post.title} | ACHIDA`,
      description: post.summary || undefined,
      url: `/writing/${slug}/`,
      type: "article",
      publishedTime: post.date,
    },
  }
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const posts = getPosts()
  const i = posts.findIndex((p) => p.slug === slug)
  if (i < 0) notFound()
  const post = posts[i]
  const newer = posts[i - 1]
  const older = posts[i + 1]

  return (
    <main
      id="main-content"
      data-owner={post.title}
      style={{ "--wire": wireVar(post.layer) } as CSSProperties}
    >
      <article>
        <section className="chapter" data-chapter="Post">
          <div className="inner">
            <Sleeve as="h1" wire={post.layer} className="post-title">
              {post.title}
            </Sleeve>
            <Reveal>
              <div className="post-meta post-meta-page">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.minutes} min read</span>
                {post.tags.map((t) => (
                  <span key={t} className="tagline">
                    {t}
                  </span>
                ))}
              </div>
              {post.summary && <p className="lede">{post.summary}</p>}
            </Reveal>
          </div>
        </section>

        <section className="chapter band" data-chapter="Read">
          <div className="inner">
            <div className="article" dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </section>
      </article>

      <section className="chapter" data-chapter="Next">
        <div className="inner post-nav">
          {newer ? (
            <Link className="mate" href={`/writing/${newer.slug}/`}>
              <span className="conn-card">
                <span className="label">Newer</span>
                <span className="title">{newer.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link className="mate" href={`/writing/${older.slug}/`}>
              <span className="conn-card">
                <span className="label">Older</span>
                <span className="title">
                  {older.title}
                  <Arrow />
                </span>
              </span>
            </Link>
          ) : (
            <Link className="mate" href="/writing/">
              <span className="conn-card">
                <span className="label">All posts</span>
                <span className="title">
                  Writing
                  <Arrow />
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>
    </main>
  )
}
