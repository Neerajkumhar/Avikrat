import type { Benchmark } from '../../types'
import { StatusBadge } from '../cards/StatusBadge'
import { BenchmarkComparison } from './BenchmarkComparison'

interface BenchmarkCardProps {
  benchmark: Benchmark
}

export function BenchmarkCard({ benchmark }: BenchmarkCardProps) {
  return (
    <article className="flex flex-col rounded-md border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">{benchmark.metric}</h3>
        <StatusBadge status={benchmark.status} />
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
        {benchmark.description}
      </p>

      <div className="mt-5">
        <BenchmarkComparison benchmark={benchmark} />
      </div>
    </article>
  )
}
