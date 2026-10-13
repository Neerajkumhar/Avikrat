import { solutions } from '../data/solutions'
import type { Solution } from '../types'

export async function getSolutions(): Promise<Solution[]> {
  return solutions
}
