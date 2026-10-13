import { Link } from 'react-router-dom'
import type { Benchmark } from '../../types'

interface BenchmarkPreviewStripProps {
  benchmarks: Benchmark[]
}

/**
 * Compact variant for the Home page: label plus a literal "Coming soon".
 * The dashed DataStatusPanel treatment would be visually noisy repeated
 * four times in a row, so the full panel is reserved for /benchmarks.
 */
export function BenchmarkPreviewStrip({ benchmarks }: BenchmarkPreviewStripProps) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benchmarks.map((benchmark) => (
          <div key={benchmark.id} className="rounded-md border border-border bg-surface px-4 py-3">
            <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
              {benchmark.metric}
            </p>
            <p className="mt-1.5 text-sm font-medium text-text-primary">Coming soon</p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm text-text-muted">
        No benchmark figures are published until both a baseline and an AVIKRAT
        measurement have been verified.
      </p>

      <Link
        to="/benchmarks"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
      >
        View benchmark methodology
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}
