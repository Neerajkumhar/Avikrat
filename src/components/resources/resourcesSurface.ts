/**
 * Resources page palette.
 *
 * Identical hexes to the Technology / Models / Benchmarks / Research / Qwen /
 * Solutions / Company surfaces — the Resources hub is the same midnight
 * laboratory as the rest of the technology family, so a visitor never crosses a
 * seam between routes. `raised` is the raised band used to alternate section
 * rhythm.
 */
export const RESOURCES_SURFACE = {
  base: '#FFFFFF',
  raised: '#F5F5F7',
  text: '#1D1D1F',
  textSecondary: '#555555',
  accent: '#0071E3',
  violet: '#0071E3',
  border: '#D2D2D7',
  muted: '#6E6E73',
} as const

export const RESOURCES_GRADIENT = 'linear-gradient(90deg,#0071E3 0%,#0071E3 100%)'

/**
 * Opt-in flow pulse for connector lines. Reuses the existing `avikrat-flow`
 * keyframe (theme.css) through the motion-safe variant, so it never paints for
 * a visitor who prefers reduced motion and adds no new dependency.
 */
export const FLOW_PULSE = 'motion-safe:animate-[avikrat-flow_3.2s_ease-in-out_infinite]'
