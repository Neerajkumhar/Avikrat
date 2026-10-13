import type { Benchmark } from '../../types'

interface BenchmarkTableProps {
  benchmarks: Benchmark[]
}

function statusLabel(benchmark: Benchmark) {
  return benchmark.status === 'available' ? 'Measured' : 'Coming soon'
}

export function BenchmarkTable({ benchmarks }: BenchmarkTableProps) {
  return (
    <>
      {/* Desktop: semantic table */}
      <div className="hidden overflow-x-auto rounded-md border border-border md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            AVIKRAT benchmark metrics and their current measurement status
          </caption>
          <thead>
            <tr className="border-b border-border bg-surface-raised">
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Metric
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Unit
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {benchmarks.map((benchmark) => (
              <tr key={benchmark.id} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-medium text-text-primary">
                  {benchmark.metric}
                </th>
                <td className="px-4 py-3 text-text-secondary">{benchmark.category}</td>
                <td className="px-4 py-3 font-mono text-text-secondary">
                  {benchmark.unit ?? '—'}
                </td>
                <td className="px-4 py-3 text-text-secondary">{statusLabel(benchmark)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked definition list */}
      <dl className="space-y-3 md:hidden">
        {benchmarks.map((benchmark) => (
          <div key={benchmark.id} className="rounded-md border border-border bg-surface p-4">
            <dt className="font-medium text-text-primary">{benchmark.metric}</dt>
            <dd className="mt-2 space-y-1 text-sm text-text-secondary">
              <p>
                <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
                  Category{' '}
                </span>
                {benchmark.category}
              </p>
              <p>
                <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
                  Unit{' '}
                </span>
                {benchmark.unit ?? '—'}
              </p>
              <p>
                <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
                  Status{' '}
                </span>
                {statusLabel(benchmark)}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}
