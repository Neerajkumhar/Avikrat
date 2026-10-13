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
  base: '#070914',
  raised: '#0D1020',
  text: '#F7F8FF',
  textSecondary: '#A1A9BF',
  accent: '#398BFF',
  violet: '#8657FF',
  border: '#242A40',
  muted: '#5D6784',
} as const

export const RESOURCES_GRADIENT = 'linear-gradient(90deg,#398BFF 0%,#8657FF 100%)'

/**
 * Opt-in flow pulse for connector lines. Reuses the existing `avikrat-flow`
 * keyframe (theme.css) through the motion-safe variant, so it never paints for
 * a visitor who prefers reduced motion and adds no new dependency.
 */
export const FLOW_PULSE = 'motion-safe:animate-[avikrat-flow_3.2s_ease-in-out_infinite]'
