import { useAsync } from './useAsync'
import { getSolutions } from '../services/solutions'
import type { AsyncState, Solution } from '../types'

export function useSolutions(): AsyncState<Solution[]> {
  return useAsync<Solution[]>(getSolutions, [])
}
