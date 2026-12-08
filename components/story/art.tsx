// Drawn arrow in the display stroke weight, used in place of unicode glyphs.
export function Arrow({ dir = "right" }: { dir?: "right" | "up-right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "-0.12em", marginLeft: "0.35em" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="square"
    >
      {dir === "right" ? <path d="M3 12h17M13 5l7 7-7 7" /> : <path d="M6 18 18 6M8 6h10v10" />}
    </svg>
  )
}
