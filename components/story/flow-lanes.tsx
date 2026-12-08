"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { CSSProperties } from "react"
import type { Flow } from "@/components/site-data"
import { ease } from "@/components/story/motion"
import { wireVar, type Wire } from "@/components/story/wire"

// A route: terminals in order, joined by the project's wire colour.
export function FlowLanes({ flow, wire }: { flow: Flow; wire: Wire }) {
  const reduce = useReducedMotion()
  let n = 0
  return (
    <div style={{ "--wire": wireVar(wire) } as CSSProperties}>
      {flow.lanes.map((lane) => (
        <div className="route" key={lane.label}>
          <h3>{lane.label}</h3>
          <ol className="terminals">
            {lane.steps.map((step) => {
              const k = n++
              const props = reduce
                ? {}
                : {
                    "data-reveal": true,
                    initial: { opacity: 0, x: -18 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: true, amount: 0.4 },
                    transition: { duration: 0.6, delay: (k % 4) * 0.14, ease },
                  }
              return (
                <motion.li className="terminal" key={step.name} {...props}>
                  <b>{String(k + 1).padStart(2, "0")}</b>
                  <strong>{step.name}</strong>
                  {step.note && <small>{step.note}</small>}
                </motion.li>
              )
            })}
          </ol>
        </div>
      ))}
      <p className="route-cap">{flow.caption}</p>
    </div>
  )
}
