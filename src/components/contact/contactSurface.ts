/**
 * Contact page palette.
 *
 * The same midnight hexes as the Models / Benchmarks / Research / Solutions
 * surfaces, so /contact reads as the same room as the rest of the technology
 * family. `raised` is the alternating band used for section rhythm.
 */
export const CONTACT_SURFACE = {
  base: '#FFFFFF',
  raised: '#F5F5F7',
  text: '#1D1D1F',
  textSecondary: '#555555',
  accent: '#0071E3',
  violet: '#0071E3',
  border: '#D2D2D7',
  /** Recoverable error tint — legible on the midnight ground. */
  danger: '#C0392B',
} as const

/**
 * Opt-in flow pulse for connector lines. Reuses the existing `avikrat-flow`
 * keyframe through the motion-safe variant, so it never paints for a visitor
 * who prefers reduced motion and adds no dependency.
 */
export const FLOW_PULSE = 'motion-safe:animate-[avikrat-flow_3.2s_ease-in-out_infinite]'

/** Smooth in-page scroll that respects reduced-motion preferences. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
