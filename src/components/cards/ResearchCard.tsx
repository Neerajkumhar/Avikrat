import type { ResearchTopic } from '../../types'
import { StatusBadge } from './StatusBadge'

interface ResearchCardProps {
  topic: ResearchTopic
}

export function ResearchCard({ topic }: ResearchCardProps) {
  return (
    <article className="rounded-[24px] border border-border bg-white p-7 shadow-[0_1px_2px_rgba(29,29,31,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_32px_rgba(29,29,31,0.08)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">{topic.title}</h3>
        <StatusBadge status={topic.status} />
      </div>
      <p className="mt-1 font-mono text-xs text-text-muted">{topic.phase}</p>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{topic.description}</p>
    </article>
  )
}