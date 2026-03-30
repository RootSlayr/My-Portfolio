"use client"

import { useState } from "react"
import Image from "next/image"

const sections = [
  {
    index: "01",
    title: "MOTORSPORT",
    items: ["F1", "IndyCar", "Endurance", "WRC", "MotoGP", "NASCAR", "Formula E"],
    description: "Car goes VROOOOOOM. Watching real races across every discipline — from the streets of Monaco to the forests of Wales.",
    image: "/images/me_at_f1.jpg",
  },
  {
    index: "02",
    title: "GAMES",
    items: ["RPGs", "Action", "Racing", "Soulslike", "Strategy", "Indie", "Multiplayer", "Retro"],
    description: "Exploring worlds beyond. RPGs, Soulslikes, racing games, strategy — anything with depth and systems.",
    image: "/images/games_i_play.png",
  },
  {
    index: "03",
    title: "OUTDOORS",
    items: ["Trekking", "Hiking", "Trials", "Photography", "Stargazing"],
    description: "Living amongst trees and animals. Long trails, technical terrain, and photography under dark skies.",
    image: "/images/outdoors_hike.jpg",
  },
  {
    index: "04",
    title: "BOOKS",
    items: ["Action", "Fantasy", "Horror", "Thriller"],
    description: "Delving into the world beneath the ink. Horror, action, fantasy — anything that pulls you under.",
    image: "/images/books_reading.jpeg",
  },
]

export function Whoami() {
  const [showAllSections, setShowAllSections] = useState(false)
  const visibleSections = showAllSections ? sections : [sections[0]]

  return (
    <section id="whoami" className="border-b border-border">
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 05 ] — PERSONAL</span>
        <span className="section-label">OUTSIDE THE TERMINAL</span>
      </div>

      <div className="px-6 md:px-12 py-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">
          PERSONAL<br />INTERESTS
        </h2>

        <div className="divide-y divide-border">
          {visibleSections.map((section, i) => (
            <div
              key={section.index}
              className={`py-12 grid md:grid-cols-2 gap-12 items-center ${i > 0 ? "pt-12" : ""}`}
            >
              {/* Image */}
              <div
                className="relative w-full overflow-hidden border border-border"
                style={{ aspectRatio: "16/10" }}
              >
                <Image
                  src={section.image}
                  alt={section.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="mono text-[0.65rem] text-muted-foreground">{section.index}</span>
                  <h3 className="mono text-sm font-bold tracking-widest text-foreground">{section.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                  {section.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span
                      key={item}
                      className="mono text-[0.65rem] px-2 py-1 border border-border text-muted-foreground tracking-wide"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8">
          <button
            onClick={() => setShowAllSections(!showAllSections)}
            className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
          >
            {showAllSections ? "— COLLAPSE" : "+ EXPAND ALL"}
          </button>
        </div>
      </div>
    </section>
  )
}
