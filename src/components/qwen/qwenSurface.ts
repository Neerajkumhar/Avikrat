/**
 * Qwen3-1.7B model-detail page palette.
 *
 * Identical hexes to the Models / Benchmarks surface — the detail page is the
 * same ground as the section that links to it, so the visitor never crosses a
 * seam. `secondary` is the raised band used to alternate section rhythm.
 */
export const QWEN_SURFACE = {
  base: '#070914',
  secondary: '#0D1020',
  text: '#F7F8FF',
  textSecondary: '#A1A9BF',
  accent: '#398BFF',
  violet: '#8657FF',
  border: '#242A40',
} as const

export const QWEN_GRADIENT = 'linear-gradient(90deg,#398BFF 0%,#8657FF 100%)'
