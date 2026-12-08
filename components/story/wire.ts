export type Wire = "hardware" | "firmware" | "backend" | "ai" | "contact"
export const wireVar = (w: Wire) => `var(--w-${w})`
