/**
 * Benchmarks page palette — the task's explicit "AVIKRAT visual system" hexes.
 * Shared so every section draws the same ground, accent, and text tones.
 */
export const BM_SURFACE = {
  base: '#FFFFFF',
  raised: '#F5F5F7',
  accent: '#0071E3',
  violet: '#0071E3',
  text: '#1D1D1F',
  textSecondary: '#555555',
  border: '#D2D2D7',
} as const

export const BM_GRADIENT = 'linear-gradient(90deg,#0071E3 0%,#0071E3 100%)'