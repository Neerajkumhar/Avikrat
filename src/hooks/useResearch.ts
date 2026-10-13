import { useAsync } from './useAsync'
import { getResearchTopics } from '../services/research'
import type { AsyncState, ResearchTopic } from '../types'

export function useResearch(): AsyncState<ResearchTopic[]> {
  return useAsync<ResearchTopic[]>(getResearchTopics, [])
}
