import { models } from '../data/models'
import type { Model } from '../types'

/**
 * Phase 2: replace the body with `fetch('/api/models').then(r => r.json())`.
 * The signature is the contract components already depend on.
 */

export async function getModels(): Promise<Model[]> {
  return models
}

export async function getModelById(id: string): Promise<Model | null> {
  return models.find((model) => model.id === id) ?? null
}
