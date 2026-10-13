import type { ResearchTopic } from '../../types'
import { StatusBadge } from './StatusBadge'

interface ResearchCardProps {
  topic: ResearchTopic
}

export function ResearchCard({ topic }: ResearchCardProps) {
  return (
    <article className="rounded-md border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">{topic.title}</h3>
        <StatusBadge status={topic.status} />
      </div>
      <p className="mt-1 font-mono text-xs text-text-muted">{topic.phase}</p>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{topic.description}</p>
    </article>
  )
}