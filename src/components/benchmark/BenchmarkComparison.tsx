import type { Benchmark } from '../../types'
import { DataStatusPanel } from '../layout/DataStatusPanel'

interface BenchmarkComparisonProps {
  benchmark: Benchmark
}

/**
 * Renders paired bars only when status is 'available' and both values are
 * non-null. Any other case renders the shared empty state, so the site cannot
 * display a chart built from unverified numbers.
 */
export function BenchmarkComparison({ benchmark }: BenchmarkComparisonProps) {
  const hasBoth =
    benchmark.status === 'available' &&
    benchmark.baseline !== null &&
    benchmark.avikrat !== null

  if (!hasBoth) {
    return (
      <DataStatusPanel
        label={benchmark.metric}
        status={benchmark.status}
        note="Results appear here once both a baseline and an AVIKRAT measurement are verified."
      />
    )
  }

  const baseline = benchmark.baseline ?? 0
  const avikrat = benchmark.avikrat ?? 0
  const max = Math.max(baseline, avikrat) || 1

  const rows = [
    { label: 'Baseline', value: baseline, bar: 'bg-border-strong' },
    { label: 'AVIKRAT', value: avikrat, bar: 'bg-accent' },
  ]

  return (
    <dl className="space-y-3">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="font-mono text-xs tracking-wide text-text-muted uppercase">
              {row.label}
            </dt>
            <dd className="font-mono text-sm text-text-primary tabular-nums">
              {row.value}
              {benchmark.unit ? ` ${benchmark.unit}` : ''}
            </dd>
          </div>
          <div className="mt-1.5 h-1.5 w-full rounded-sm bg-surface-sunken">
            <div
              className={`h-full rounded-sm ${row.bar}`}
              style={{ width: `${Math.max((row.value / max) * 100, 2)}%` }}
            />
          </div>
        </div>
      ))}
    </dl>
  )
}
