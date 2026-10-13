import { useAsync } from './useAsync'
import { getModels } from '../services/models'
import type { AsyncState, Model } from '../types'

export function useModels(): AsyncState<Model[]> {
  return useAsync<Model[]>(getModels, [])
}
