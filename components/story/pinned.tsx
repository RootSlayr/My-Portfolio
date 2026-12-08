"use client"

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion"
import { useRef, type CSSProperties } from "react"
import type { Layer } from "@/components/site-data"
import { Sleeve } from "@/components/story/motion"
import { wireVar } from "@/components/story/wire"

type LayerItem = { key: Layer; title: string; text: string }
type Moment = { period: string; company: string; role: string; text: string; layer: Layer }

// ---------- layers: four wires drawn one after another while the scene is pinned ----------

function LayerRow({ item, i, p, reduce }: { item: LayerItem; i: number; p: MotionValue<number>; reduce: boolean | null }) {
  const start = 0.05 + i * 0.2
  const end = start + 0.17
  const scaleX = useTransform(p, [start, end], [0, 1])
  const textOpacity = useTransform(p, [end - 0.06, end], [0.18, 1])
  return (
    <li className="run" style={{ "--wire": wireVar(item.key) } as CSSProperties}>
      <div className="run-head">
        <span className="run-label">{item.title}</span>
        <motion.div className="run-wire" data-reveal style={reduce ? undefined : { scaleX }} />
        <span className="run-end" aria-hidden="true" />
      </div>
      <motion.p data-reveal style={reduce ? undefined : { opacity: textOpacity }}>
        {item.text}
      </motion.p>
    </li>
  )
}

export function PinnedLayers({ items }: { items: LayerItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  // Routed through a spring so values stay in JS and track the scene range exactly
  // (native scroll timelines mis-map a sticky scene).
  const progress = useSpring(scrollYProgress, { stiffness: 400, damping: 50, restDelta: 0.0005 })
  return (
    <div className="pin-scene" ref={ref} style={{ "--steps": 3.4 } as CSSProperties}>
      <div className="pin-stage">
        <div className="inner">
          <Sleeve wire="backend">The layers</Sleeve>
          <ul className="runs">
            {items.map((item, i) => (
              <LayerRow key={item.key} item={item} i={i} p={progress} reduce={reduce} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// ---------- moments: one entry at a time, scrubbed along a spine ----------

function MomentItem({ m, i, n, p, reduce }: { m: Moment; i: number; n: number; p: MotionValue<number>; reduce: boolean | null }) {
  const seg = 1 / n
  const s = i * seg
  const first = i === 0
  const last = i === n - 1
  const c = (v: number) => Math.min(1, Math.max(0, v))
  // Offsets must stay inside 0..1 and never decrease.
  const input = first
    ? [0, c(seg * 0.82), c(seg)]
    : last
      ? [c(s), c(s + seg * 0.18), 1]
      : [c(s), c(s + seg * 0.18), c(s + seg * 0.82), c(s + seg)]
  const opacity = useTransform(p, input, first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0])
  const y = useTransform(p, input, first ? [0, 0, -28] : last ? [28, 0, 0] : [28, 0, 0, -28])
  return (
    <motion.li
      className="pm-item"
      data-reveal
      style={{ "--wire": wireVar(m.layer), ...(reduce ? {} : { opacity, y }) } as CSSProperties}
    >
      <time>{m.period}</time>
      <h3>{m.company}</h3>
      <span className="role">{m.role}</span>
      <p>{m.text}</p>
    </motion.li>
  )
}

function MomentTick({ m, i, n, p }: { m: Moment; i: number; n: number; p: MotionValue<number> }) {
  const s = i / n
  const opacity = useTransform(p, [Math.max(0, s - 0.01), Math.min(1, s + 0.01)], [0.38, 1])
  return (
    <motion.li style={{ "--wire": wireVar(m.layer), opacity } as unknown as MotionStyle}>
      {m.period}
    </motion.li>
  )
}

export function PinnedMoments({ items }: { items: Moment[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const n = items.length
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  const progress = useSpring(scrollYProgress, { stiffness: 400, damping: 50, restDelta: 0.0005 })
  return (
    <div className="pin-scene" ref={ref} style={{ "--steps": n * 0.62 } as CSSProperties}>
      <div className="pin-stage">
        <div className="inner">
          <Sleeve wire="ai">The path to AI</Sleeve>
          <div className="pm">
            <div className="pm-index-wrap" aria-hidden="true">
              <div className="pm-spine">
                <motion.div style={reduce ? undefined : { scaleY: fill }} />
              </div>
              <ol className="pm-index">
                {items.map((m, i) => (
                  <MomentTick key={`${m.company}-${m.period}`} m={m} i={i} n={n} p={progress} />
                ))}
              </ol>
            </div>
            <ol className="pm-body">
              {items.map((m, i) => (
                <MomentItem key={`${m.company}-${m.period}`} m={m} i={i} n={n} p={progress} reduce={reduce} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
