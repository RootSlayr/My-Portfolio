"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { ease } from "@/components/story/motion"
import { wireVar, type Wire } from "@/components/story/wire"

const pins: { code: string; label: string; href: string; wire: Wire }[] = [
  { code: "P1", label: "Layers", href: "#layers", wire: "ai" },
  { code: "P2", label: "Path to AI", href: "#moments", wire: "backend" },
  { code: "P3", label: "Projects", href: "/projects/", wire: "firmware" },
  { code: "P4", label: "About", href: "/about/", wire: "hardware" },
  { code: "P5", label: "Contact", href: "#contact", wire: "contact" },
]

type Geo = { w: number; h: number; sleeveRight: number; sleeveY: number; pins: { x: number; y: number }[] }

// Five wires enter as one bundle, pass behind a printed sleeve, and each lands
// on its own pin. Geometry is measured, so the wires always meet their pins.
export function HeroHarness() {
  const reduce = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState<Geo | null>(null)

  useLayoutEffect(() => {
    const measure = () => {
      const el = stage.current
      if (!el) return
      const box = el.getBoundingClientRect()
      const sleeve = el.querySelector(".hero-sleeve")?.getBoundingClientRect()
      const dots = Array.from(el.querySelectorAll<HTMLElement>(".pin-link i"))
      if (!sleeve || dots.length < pins.length) return
      setGeo({
        w: box.width,
        h: box.height,
        sleeveRight: sleeve.right - box.left,
        sleeveY: sleeve.top - box.top + sleeve.height / 2,
        pins: dots.map((d) => {
          const r = d.getBoundingClientRect()
          return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }
        }),
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (stage.current) ro.observe(stage.current)
    window.addEventListener("resize", measure)
    document.fonts?.ready.then(measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  return (
    <div className="hero-stage" ref={stage}>
      {geo && (
        <svg
          className="hero-wires"
          width={geo.w}
          height={geo.h}
          viewBox={`0 0 ${geo.w} ${geo.h}`}
          aria-hidden="true"
        >
          {pins.map((pin, i) => {
            const yb = geo.sleeveY + (i - 2) * 13
            const target = geo.pins[i]
            const x0 = geo.sleeveRight - 20
            const gap = target.x - x0
            return (
              <motion.path
                key={pin.code}
                d={`M0 ${yb} L${x0} ${yb} C${x0 + gap * 0.5} ${yb}, ${target.x - gap * 0.5} ${target.y}, ${target.x} ${target.y}`}
                stroke={wireVar(pin.wire)}
                strokeWidth={10}
                {...(reduce
                  ? {}
                  : {
                      "data-reveal": true,
                      initial: { pathLength: 0 },
                      animate: { pathLength: 1 },
                      transition: { duration: 1.3, delay: 0.1 + i * 0.12, ease },
                    })}
              />
            )
          })}
        </svg>
      )}

      <motion.div
        className="hero-sleeve"
        {...(reduce
          ? {}
          : {
              "data-reveal": true,
              initial: { clipPath: "inset(0 100% 0 0)" },
              animate: { clipPath: "inset(0 0% 0 0)" },
              transition: { duration: 1, delay: 0.35, ease },
            })}
      >
        <h1 className="hero-name" aria-label="Anirudh Chidambaram">
          <span aria-hidden="true">
            Anirudh
            <br />
            Chidambaram
          </span>
        </h1>
        <p className="hero-sub">AI &amp; full-stack engineer · Melbourne</p>
      </motion.div>

      <nav className="hero-connector" aria-label="Sections">
        {pins.map((pin, i) => {
          const inner = (
            <>
              <i aria-hidden="true" />
              {pin.label}
              <small aria-hidden="true">{pin.code}</small>
            </>
          )
          const style = { "--c": wireVar(pin.wire) } as CSSProperties
          const anim = reduce
            ? {}
            : {
                "data-reveal": true,
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.5, delay: 1.1 + i * 0.1, ease },
              }
          return pin.href.startsWith("#") ? (
            <motion.a key={pin.code} className="pin-link" href={pin.href} style={style} {...anim}>
              {inner}
            </motion.a>
          ) : (
            <motion.div key={pin.code} {...anim}>
              <Link className="pin-link" href={pin.href} style={style}>
                {inner}
              </Link>
            </motion.div>
          )
        })}
      </nav>
    </div>
  )
}
