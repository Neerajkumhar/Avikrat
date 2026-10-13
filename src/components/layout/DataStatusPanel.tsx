import type { DataStatus } from '../../types'
import { StatusBadge } from '../cards/StatusBadge'

interface DataStatusPanelProps {
  label: string
  status?: DataStatus
  note?: string
}

/**
 * The single rendering for any value that has not been measured. Used
 * wherever `status !== 'available'` so every empty state looks identical.
 */
export function DataStatusPanel({
  label,
  status = 'pending',
  note,
}: DataStatusPanelProps) {
  return (
    <div className="rounded-md border border-dashed border-border-strong bg-surface-raised p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
          {label}
        </span>
        <StatusBadge status={status} />
      </div>
      <p className="mt-3 text-sm text-text-muted">
        {note ?? 'Awaiting verified measurements. No figures are published until they are.'}
      </p>
    </div>
  )
}