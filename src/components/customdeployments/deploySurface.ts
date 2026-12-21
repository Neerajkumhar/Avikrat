/**
 * Custom Deployments page palette.
 *
 * Identical hexes to every other surface on the site (Solutions, Technology,
 * Company, …) so the visitor never crosses a seam between routes. `raised` is
 * the alternating band used to give the long page rhythm; `muted` is the ink
 * for placeholders and pending states.
 */
export const DEPLOY_SURFACE = {
  base: '#FFFFFF',
  raised: '#F5F5F7',
  text: '#1D1D1F',
  textSecondary: '#555555',
  accent: '#0071E3',
  violet: '#0071E3',
  border: '#D2D2D7',
  /** Muted ink for placeholders / pending states — legible but clearly secondary. */
  muted: '#6E6E73',
} as const

export const DEPLOY_GRADIENT = 'linear-gradient(90deg,#0071E3 0%,#0071E3 100%)'

/**
 * Opt-in flow pulse for connector lines. Reuses the existing `avikrat-flow`
 * keyframe via the motion-safe variant, so it never paints for a visitor who
 * prefers reduced motion and adds no dependency.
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
