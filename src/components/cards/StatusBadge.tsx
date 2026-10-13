import type { DataStatus } from '../../types'

interface StatusBadgeProps {
  status: DataStatus
}

/** Status is never conveyed by colour alone — every tone ships with a text label. */
const statusConfig: Record<DataStatus, { label: string; className: string }> = {
  available: {
    label: 'Available',
    className: 'border-status-available/30 bg-status-available/10 text-status-available',
  },
  pending: {
    label: 'Coming soon',
    className: 'border-status-pending/30 bg-status-pending/10 text-status-pending',
  },
  research: {
    label: 'Research stage',
    className: 'border-status-research/30 bg-status-research/10 text-status-research',
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-xs ${config.className}`}
    >
      {config.label}
    </span>
  )
}