/**
 * Benchmarks page palette — the task's explicit "AVIKRAT visual system" hexes.
 * Shared so every section draws the same ground, accent, and text tones.
 */
export const BM_SURFACE = {
  base: '#070914',
  raised: '#0D1020',
  accent: '#398BFF',
  violet: '#8657FF',
  text: '#F7F8FF',
  textSecondary: '#A1A9BF',
  border: '#242A40',
} as const

export const BM_GRADIENT = 'linear-gradient(90deg,#398BFF 0%,#8657FF 100%)'