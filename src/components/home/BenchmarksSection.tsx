import { Section } from '../layout/Section'
import { benchmarks } from '../../data/benchmarks'
import type { Benchmark } from '../../types'

const DIMENSION_LABEL: Record<string, string> = {
  memory: 'Memory footprint',
  'inference-cost': 'Inference cost',
  'tokens-per-second': 'Generation throughput',
  'time-to-first-token': 'Time to first token',
  'long-context-performance': 'Long-context performance',
  'quality-retention': 'Output quality retention',
}

function valueLabel(row: Benchmark, key: 'baseline' | 'avikrat') {
  const value = row[key]
  return row.status === 'available' && value !== null ? String(value) : 'Pending'
}

function statusLabel(row: Benchmark) {
  return row.status === 'available' ? 'Measured' : 'Not yet measured'
}

function EvaluationTable() {
  return (
    <table className="block w-full border-collapse text-left md:table">
      <caption className="sr-only">AVIKRAT evaluation matrix</caption>
      <thead className="hidden md:table-header-group">
        <tr className="border-b border-border">
          <th scope="col" className="py-4 pr-6 text-[13px] font-medium text-text-muted">
            Evaluation dimension
          </th>
          <th scope="col" className="py-4 pr-6 text-[13px] font-medium text-text-muted">
            Conventional baseline
          </th>
          <th scope="col" className="border-l border-border py-4 pl-6 text-[13px] font-medium text-accent">
            AVIKRAT
          </th>
          <th scope="col" className="py-4 pl-6 text-[13px] font-medium text-text-muted">
            Status
          </th>
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {benchmarks.map((row) => (
          <tr key={row.id} className="block border-b border-border md:table-row">
            <th scope="row" className="block pt-6 pb-2 text-sm font-medium text-text-primary md:table-cell md:py-5 md:pr-6">
              {DIMENSION_LABEL[row.id] ?? row.metric}
            </th>
            <td className="block py-1.5 text-sm text-text-secondary md:table-cell md:py-5 md:pr-6">
              <span className="block text-xs text-text-muted md:hidden">Conventional baseline</span>
              {valueLabel(row, 'baseline')}
            </td>
            <td className="block py-1.5 text-sm text-text-secondary md:table-cell md:border-l md:border-border md:py-5 md:pl-6">
              <span className="block text-xs text-text-muted md:hidden">AVIKRAT</span>
              {valueLabel(row, 'avikrat')}
            </td>
            <td className="block py-1.5 pb-6 text-sm text-text-muted md:table-cell md:py-5 md:pl-6">
              <span className="block text-xs text-text-muted md:hidden">Status</span>
              {statusLabel(row)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function BenchmarksSection() {
  return (
    <Section tone="sunken" id="benchmarks" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            05 — Benchmarks
          </p>
        </div>
        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          The numbers will speak for themselves.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          We evaluate AVIKRAT against conventional inference on the same model,
          using transparent and reproducible methods. Results will be published
          as they are validated.
        </p>

        <EvaluationTable />

        <div className="mt-16 border-t border-border pt-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-text-muted uppercase">
            Methodology
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-text-secondary text-pretty">
            Comparisons will use the same base model and documented evaluation
            conditions. Memory usage, inference cost, throughput, latency,
            long-context behavior, and output quality will be assessed before
            performance claims are made.
          </p>
        </div>

        <div className="mt-10 flex items-start gap-3">
          <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="text-sm leading-6 text-text-secondary">
            <span className="text-text-primary">Current status:</span> Production-scale validation in development.
          </p>
        </div>
      </div>
    </Section>
  )
}
