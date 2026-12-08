"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { useRef, type CSSProperties, type ReactNode } from "react"

export const ease = [0.16, 1, 0.3, 1] as const

export { wireVar, type Wire } from "@/components/story/wire"
import { wireVar, type Wire } from "@/components/story/wire"

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

// A printed sleeve heading that slides on from the harness side. (Opacity and
// transform only: a clip-path would also clip the wire stub drawn outside the box.)
export function Sleeve({
  as = "h2",
  wire = "contact",
  small,
  className,
  style,
  children,
}: {
  as?: "h1" | "h2"
  wire?: Wire
  small?: string
  className?: string
  style?: CSSProperties
  children: string
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={`sleeve-h${className ? ` ${className}` : ""}`}
      style={{ "--wire": wireVar(wire), ...style } as CSSProperties}
      {...(reduce
        ? {}
        : {
            "data-reveal": true,
            initial: { opacity: 0, x: -36 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true, amount: 0.3 },
            transition: { duration: 0.8, ease },
          })}
    >
      {small && <span className="small">{small}</span>}
      {children}
    </Tag>
  )
}

// A wire that draws left to right as it enters view.
export function WireRun({ children }: { children?: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="run-wire"
      {...(reduce
        ? {}
        : {
            "data-reveal": true,
            initial: { scaleX: 0 },
            whileInView: { scaleX: 1 },
            viewport: { once: true, amount: 0.8 },
            transition: { duration: 1.1, ease },
          })}
    >
      {children}
    </motion.div>
  )
}

// A spine that draws itself as the timeline scrolls past.
export function Spine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <div className="spine" aria-hidden="true">
        <motion.div style={{ scaleY: reduce ? 1 : scaleY }} />
      </div>
      {children}
    </div>
  )
}
