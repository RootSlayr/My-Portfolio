"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const SYMBOLS = "!@#$%^&*<>[]{}|/\\?;:=+~0123456789"

function ScrambleLine({
  from,
  to,
  trigger,
  delay = 0,
  onDone,
}: {
  from: string
  to: string
  trigger: boolean
  delay?: number
  onDone?: () => void
}) {
  const [display, setDisplay] = useState(from)
  const frameRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!trigger) return

    const duration = 950

    const run = () => {
      startRef.current = null
      const animate = (timestamp: number) => {
        if (!startRef.current) startRef.current = timestamp
        const elapsed = timestamp - startRef.current
        const progress = Math.min(elapsed / duration, 1)

        const result: string[] = []
        const maxLen = Math.max(from.length, to.length)

        for (let i = 0; i < maxLen; i++) {
          const charProgress = progress * maxLen - i

          if (i >= to.length) {
            if (charProgress <= 0.8) {
              result.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)])
            }
          } else if (charProgress > 1) {
            result.push(to[i])
          } else if (charProgress > 0) {
            if (to[i] === " ") {
              result.push(" ")
            } else {
              result.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)])
            }
          } else {
            if (i < from.length) result.push(from[i])
            else result.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)])
          }
        }

        setDisplay(result.join(""))

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(animate)
        } else {
          setDisplay(to)
          onDone?.()
        }
      }
      frameRef.current = requestAnimationFrame(animate)
    }

    timerRef.current = setTimeout(run, delay)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [trigger]) // eslint-disable-line react-hooks/exhaustive-deps

  return <span style={{ display: "inline-block", minWidth: "1ch" }}>{display}</span>
}

export function Hero() {
  const [triggered, setTriggered] = useState(false)
  const [morphDone, setMorphDone] = useState(false)
  const hasTriggered = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleInteraction = useCallback(() => {
    if (hasTriggered.current) return
    hasTriggered.current = true
    timerRef.current = setTimeout(() => setTriggered(true), 500)
  }, [])

  useEffect(() => {
    const opts = { passive: true } as AddEventListenerOptions
    window.addEventListener("scroll", handleInteraction, opts)
    window.addEventListener("mousemove", handleInteraction, opts)
    window.addEventListener("keydown", handleInteraction, opts)
    window.addEventListener("touchstart", handleInteraction, opts)

    return () => {
      window.removeEventListener("scroll", handleInteraction)
      window.removeEventListener("mousemove", handleInteraction)
      window.removeEventListener("keydown", handleInteraction)
      window.removeEventListener("touchstart", handleInteraction)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [handleInteraction])

  return (
    <section id="hero" className="min-h-screen flex flex-col border-b border-border">
      {/* Top bar */}
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 00 ] — INIT</span>
        <span className="section-label">MELBOURNE, AU</span>
      </div>

      {/* Centered content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-12 py-16 text-center">
        <h1
          className="font-bold leading-[0.9] tracking-tight text-foreground mb-16"
          style={{
            fontSize: "clamp(2.8rem, 10vw, 10rem)",
            fontFamily: "var(--font-space-mono), 'Space Mono', monospace",
          }}
        >
          <ScrambleLine from="ANIRUDH" to="AI" trigger={triggered} />
          <br />
          <ScrambleLine
            from="CHIDAMBARAM"
            to="ENGINEER."
            trigger={triggered}
            delay={120}
            onDone={() => setMorphDone(true)}
          />
        </h1>

        {/* Appears after morph */}
        <div
          className="flex flex-col items-center gap-6"
          style={{
            opacity: morphDone ? 1 : 0,
            transform: morphDone ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
            pointerEvents: morphDone ? "auto" : "none",
          }}
        >
          <p className="text-muted-foreground max-w-md leading-relaxed text-sm md:text-base text-center">
            RAG pipelines, LLM systems, AWS cloud. Masters in IT from Monash.
            Background in embedded systems and electrical engineering.
          </p>

          {/* Name — smaller, appears with buttons */}
          <p
            className="tracking-[0.35em] text-sm text-muted-foreground"
            style={{ fontFamily: "var(--font-space-mono), 'Space Mono', monospace" }}
          >
            ANIRUDH CHIDAMBARAM
          </p>

          <div className="flex gap-4">
            <Link
              href="#projects"
              className="mono inline-flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-widest transition-colors duration-150"
              style={{ backgroundColor: "#C8FF00", color: "#060606" }}
              onMouseEnter={(e) => {
                ; (e.currentTarget as HTMLElement).style.backgroundColor = "#F0ECE3"
              }}
              onMouseLeave={(e) => {
                ; (e.currentTarget as HTMLElement).style.backgroundColor = "#C8FF00"
              }}
            >
              VIEW WORK <ArrowRight className="h-3 w-3" />
            </Link>
            <Link
              href="#contact"
              className="mono inline-flex items-center px-6 py-3 text-xs tracking-widest border border-border text-foreground hover:border-foreground transition-colors duration-150"
            >
              CONTACT
            </Link>
          </div>
        </div>

        {/* Hint — fades out when triggered */}
        <p
          className="section-label absolute bottom-20"
          style={{
            opacity: triggered ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        >
          — MOVE OR SCROLL TO CONTINUE —
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">37.8136° S, 144.9631° E</span>
        <span className="section-label">↓ SCROLL TO EXPLORE</span>
      </div>
    </section>
  )
}
