/**
 * Custom Deployments page palette.
 *
 * Identical hexes to every other surface on the site (Solutions, Technology,
 * Company, …) so the visitor never crosses a seam between routes. `raised` is
 * the alternating band used to give the long page rhythm; `muted` is the ink
 * for placeholders and pending states.
 */
export const DEPLOY_SURFACE = {
  base: '#070914',
  raised: '#0D1020',
  text: '#F7F8FF',
  textSecondary: '#A1A9BF',
  accent: '#398BFF',
  violet: '#8657FF',
  border: '#242A40',
  /** Muted ink for placeholders / pending states — legible but clearly secondary. */
  muted: '#5D6784',
} as const

export const DEPLOY_GRADIENT = 'linear-gradient(90deg,#398BFF 0%,#8657FF 100%)'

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
