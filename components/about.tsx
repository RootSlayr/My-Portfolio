"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 01 ] — ABOUT</span>
        <span className="section-label">ANIRUDH CHIDAMBARAM</span>
      </div>

      <div className="px-6 md:px-12 py-16 grid md:grid-cols-2 gap-16 items-start">
        {/* Image */}
        <div className="relative w-full overflow-hidden border border-border" style={{ aspectRatio: "4/5", maxWidth: "28rem" }}>
          <Image
            src="/images/me2.jpg?height=560&width=448"
            alt="Anirudh Chidambaram"
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 leading-tight">
            WHO<br />AM I
          </h2>

          <p className="text-muted-foreground mb-6 leading-relaxed text-sm md:text-base">
            AI engineer with a background in embedded systems, backend infrastructure, electrical
            engineering, and motorsport. Masters in IT from Monash University. Currently building
            production AI systems at ROI Growth Agency — where I designed and shipped ContextIQ,
            a multi-tenant RAG pipeline on AWS.
          </p>
          <p className="text-muted-foreground mb-6 leading-relaxed text-sm md:text-base">
            Before AI, I was writing firmware validation tools at Kawasaki Robotics, fixing broken
            CI/CD pipelines at Aera Technology, and designing circuits for an electric formula car
            at Velocita Racing that had to actually work on track day.
          </p>
          <p className="text-muted-foreground mb-12 leading-relaxed text-sm md:text-base">
            Started in electrical engineering, went through embedded systems and backend, and ended
            up building production AI. Curious about everything. Builder by instinct.
          </p>

          <a
            href="https://drive.google.com/file/d/1AY52ZX6Xt2l27sm2XGHXg3wj5ZbLv8lY/view"
            target="_blank"
            rel="noopener noreferrer"
            className="mono inline-flex items-center gap-2 px-6 py-3 border border-border text-xs tracking-widest text-foreground hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors w-fit"
          >
            VIEW RESUME <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  )
}
