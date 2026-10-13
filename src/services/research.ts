import { researchTopics } from '../data/research'
import type { ResearchTopic } from '../types'

export async function getResearchTopics(): Promise<ResearchTopic[]> {
  return researchTopics
}
