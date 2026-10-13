import { Link } from 'react-router-dom'
import type { Model } from '../../types'
import { StatusBadge } from './StatusBadge'

interface ModelCardProps {
  model: Model
}

export function ModelCard({ model }: ModelCardProps) {
  return (
    <article className="rounded-md border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="break-words text-lg font-semibold text-text-primary">{model.name}</h3>
          <p className="mt-1 font-mono text-xs text-text-muted">
            {model.baseModel} + {model.architecture}
          </p>
        </div>
        <StatusBadge status={model.status} />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-text-secondary">{model.summary}</p>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm">
        <div>
          <dt className="font-mono text-xs tracking-wide text-text-muted uppercase">
            Base model
          </dt>
          <dd className="mt-1 text-text-primary">{model.baseModel}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs tracking-wide text-text-muted uppercase">
            Architecture
          </dt>
          <dd className="mt-1 text-text-primary">{model.architecture}</dd>
        </div>
      </dl>

      <Link
        to={`/models/${model.id}`}
        aria-label={`View deployment for ${model.name}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
      >
        View deployment
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}