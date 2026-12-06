"use client"

import { useEffect, useRef } from "react"
import type { Flow } from "@/components/site-data"

// The diagram is fully visible by default. When it first scrolls into view the
// steps light up in order, like a signal travelling along the path.
export function FlowDiagram({ flow, title }: { flow: Flow; title: string }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    el.dataset.state = "armed"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.state = "live"
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  let n = 0
  return (
    <figure className="flow" ref={ref}>
      {flow.lanes.map((lane) => (
        <div className="lane" key={lane.label}>
          <p className="lane-label">{lane.label}</p>
          <ol className="steps" aria-label={`${title}: ${lane.label} path`}>
            {lane.steps.map((step) => (
              <li key={step.name} style={{ "--n": n++ } as React.CSSProperties}>
                {step.name}
                {step.note && <span className="step-note">{step.note}</span>}
              </li>
            ))}
          </ol>
        </div>
      ))}
      <figcaption>{flow.caption}</figcaption>
    </figure>
  )
}
