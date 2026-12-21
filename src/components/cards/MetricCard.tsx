import type { Metric } from '../../types'
import { DataStatusPanel } from '../layout/DataStatusPanel'

interface MetricCardProps {
  label: string
  metric: Metric
}

/**
 * Renders a value only when status is 'available' AND the value is non-null.
 * Any other combination falls through to the shared empty state, so an
 * unmeasured metric can never display a number.
 */
export function MetricCard({ label, metric }: MetricCardProps) {
  if (metric.status !== 'available' || metric.value === null) {
    return <DataStatusPanel label={label} status={metric.status} note={metric.note} />
  }

  return (
    <div className="rounded-[20px] border border-border bg-white p-6">
      <p className="font-mono text-xs tracking-wide text-text-muted uppercase">{label}</p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-mono text-3xl font-semibold text-text-primary tabular-nums">
          {metric.value}
        </span>
        {metric.unit ? (
          <span className="text-sm text-text-secondary">{metric.unit}</span>
        ) : null}
      </p>
      {metric.note ? <p className="mt-2 text-sm text-text-muted">{metric.note}</p> : null}
    </div>
  )
}