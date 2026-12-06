// Decorative copper traces for the title block: drawn once on load, then a
// slow signal pulse runs along each one. Purely visual, so hidden from assistive tech.
const traces = [
  "M780 0 V130 L824 174 V310 L780 354 V500",
  "M880 0 V80 L924 124 V420 L968 464 V500",
  "M0 240 H64 L104 280 V720",
  "M1410 0 V300 L1374 336 V720",
]

const pads = [
  [780, 506],
  [968, 506],
  [104, 720],
  [1374, 720],
]

export function Traces() {
  return (
    <svg
      className="traces"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {traces.map((d, i) => (
        <g key={d} style={{ "--i": i } as React.CSSProperties}>
          <path className="trace" d={d} pathLength={1} />
          <path className="pulse" d={d} pathLength={1} />
        </g>
      ))}
      {pads.map(([cx, cy], i) => (
        <circle
          className="pad"
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy - 6}
          r="5"
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}
