/**
 * Qwen3-1.7B model-detail page palette.
 *
 * Identical hexes to the Models / Benchmarks surface — the detail page is the
 * same ground as the section that links to it, so the visitor never crosses a
 * seam. `secondary` is the raised band used to alternate section rhythm.
 */
export const QWEN_SURFACE = {
  base: '#FFFFFF',
  secondary: '#F5F5F7',
  text: '#1D1D1F',
  textSecondary: '#555555',
  accent: '#0071E3',
  violet: '#0071E3',
  border: '#D2D2D7',
} as const

export const QWEN_GRADIENT = 'linear-gradient(90deg,#0071E3 0%,#0071E3 100%)'
