import { benchmarks } from '../../data/benchmarks'
import type { DataStatus } from '../../types'
import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { SOLUTIONS_SURFACE } from './solutionsSurface'

const ROWS: { dimension: string; id: string }[] = [
  { dimension: 'Memory footprint', id: 'memory' },
  { dimension: 'Inference cost', id: 'inference-cost' },
  { dimension: 'Throughput', id: 'tokens-per-second' },
  { dimension: 'Time to first token', id: 'time-to-first-token' },
  { dimension: 'Context scaling', id: 'long-context-performance' },
  { dimension: 'Output quality', id: 'quality-retention' },
]

function statusLabel(status: DataStatus): string {
  if (status === 'available') return 'Available'
  if (status === 'research') return 'In research'
  return 'Pending validation'
}

/**
 * Section 04 — the evaluation framework.
 *
 * The row set comes straight from the benchmark data source, so the status a
 * visitor reads here is the same status the Benchmarks page renders. Every row
 * is currently `pending`, so every row reads "Pending validation" — nothing is
 * presented as a measured result.
 */
export function EvaluationFrameworkSection() {
  const rows = ROWS.map(({ dimension, id }) => {
    const benchmark = benchmarks.find((b) => b.id === id)
    return {
      dimension,
      description: benchmark?.description ?? '—',
      status: benchmark?.status ?? 'pending',
    }
  })

  return (
    <TechSectionShell
      id="evaluation"
      index="04"
      label="Evaluation"
      title={
        <>
          A solution must{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            survive measurement.
          </span>
        </>
      }
      lede="Any claim about efficiency or quality has to be reproducible. The same evaluation framework applied across the platform defines the dimensions this research is accountable to."
      tone="raised"
      surface={SOLUTIONS_SURFACE}
    >
      <div className="hidden sm:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.1]">
              <th className="pb-4 font-mono text-[9px] font-normal tracking-[0.25em] text-[#6C7A99] uppercase">
                Dimension
              </th>
              <th className="pb-4 font-mono text-[9px] font-normal tracking-[0.25em] text-[#6C7A99] uppercase">
                What we investigate
              </th>
              <th className="pb-4 text-right font-mono text-[9px] font-normal tracking-[0.25em] text-[#6C7A99] uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.dimension} className="border-b border-white/[0.06] align-top">
                <td className="py-5 pr-6 text-sm font-medium text-[#F7F8FF]">
                  {row.dimension}
                </td>
                <td className="py-5 pr-6 max-w-[520px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                  {row.description}
                </td>
                <td className="py-5 text-right">
                  <StatusPill status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-6 sm:hidden">
        {rows.map((row) => (
          <div key={row.dimension} className="border-t border-white/[0.08] pt-5">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-medium text-[#F7F8FF]">{row.dimension}</p>
              <StatusPill status={row.status} />
            </div>
            <p className="mt-3 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
              {row.description}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-[720px] text-sm leading-[1.75] text-[#8C95AE] text-pretty">
        Performance depends on the model, workload, implementation, hardware, and
        evaluation method. Results will be reported only when supported by
        reproducible measurements.
      </p>

      <div className="mt-9">
        <Button to="/benchmarks" variant="outline" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            Explore the Benchmark Framework
          </span>
        </Button>
      </div>
    </TechSectionShell>
  )
}

function StatusPill({ status }: { status: DataStatus }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-[#3A4159] px-2.5 py-1 font-mono text-[8px] tracking-[0.18em] text-[#8C95AE] uppercase">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4A5470]" />
      {statusLabel(status)}
    </span>
  )
}
