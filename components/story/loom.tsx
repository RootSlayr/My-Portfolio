"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

type State = { i: number; total: number; label: string }
const pad = (n: number) => String(n).padStart(2, "0")

// The fixed harness: five wires that energize with page scroll, wrapped in a
// printed sleeve that reads the current chapter.
export function Loom() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [s, setS] = useState<State>({ i: 1, total: 1, label: "" })
  const { scrollYProgress } = useScroll()
  const grow = useSpring(scrollYProgress, { stiffness: 110, damping: 30 })

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"))
    if (!els.length) return
    const update = () => {
      const mid = window.innerHeight * 0.4
      let idx = 0
      els.forEach((el, n) => {
        if (el.getBoundingClientRect().top <= mid) idx = n
      })
      const next = { i: idx + 1, total: els.length, label: els[idx].dataset.chapter ?? "" }
      setS((p) => (p.i === next.i && p.total === next.total && p.label === next.label ? p : next))
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [pathname])

  return (
    <div className="loom" aria-hidden="true">
      <div className="loom-wires">
        {[0, 1, 2, 3, 4].map((n) => (
          <div className="loom-wire" key={n}>
            <motion.div style={{ scaleY: reduce ? 1 : grow }} />
          </div>
        ))}
      </div>
      <div className="loom-sleeve">
        <span>
          {pad(s.i)}/{pad(s.total)} {s.label}
        </span>
      </div>
    </div>
  )
}
