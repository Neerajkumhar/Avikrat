/**
 * Contact page palette.
 *
 * The same midnight hexes as the Models / Benchmarks / Research / Solutions
 * surfaces, so /contact reads as the same room as the rest of the technology
 * family. `raised` is the alternating band used for section rhythm.
 */
export const CONTACT_SURFACE = {
  base: '#070914',
  raised: '#0D1020',
  text: '#F7F8FF',
  textSecondary: '#A1A9BF',
  accent: '#398BFF',
  violet: '#8657FF',
  border: '#242A40',
  /** Recoverable error tint — legible on the midnight ground. */
  danger: '#FF8098',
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
