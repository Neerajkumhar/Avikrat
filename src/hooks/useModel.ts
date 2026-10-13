import { useAsync } from './useAsync'
import { getModelById } from '../services/models'
import type { AsyncState, Model } from '../types'

export function useModel(id: string): AsyncState<Model> {
  return useAsync<Model>(async () => {
    const model = await getModelById(id)

    if (!model) {
      throw new Error(`Model not found: ${id}`)
    }

    return model
  }, [id])
}
