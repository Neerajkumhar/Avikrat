import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'
import { benchmarks } from '../../data/benchmarks'
import { Button } from '../buttons/Button'

/** The evaluation dimensions the Research page names, mapped to benchmark ids. */
const DIMENSIONS: { label: string; benchmarkId: string }[] = [
  { label: 'Memory footprint', benchmarkId: 'memory' },
  { label: 'Time to first token', benchmarkId: 'time-to-first-token' },
  { label: 'Generation throughput', benchmarkId: 'tokens-per-second' },
  { label: 'Inference cost', benchmarkId: 'inference-cost' },
  { label: 'Long-context behavior', benchmarkId: 'long-context-performance' },
  { label: 'Output quality', benchmarkId: 'quality-retention' },
]

/**
 * Resolve a display status from the benchmark record. Values are shown only
 * when the record is verified AND a value is present; otherwise the row is
 * labelled pending. This is the same rule the Benchmarks page enforces.
 */
function statusLabel(metric: (typeof benchmarks)[number]): string {
  if (metric.status === 'available' && metric.avikrat !== null) return 'Measured'
  if (metric.status === 'research') return 'Research stage'
  return 'Pending validation'
}

/**
 * Section 05 — how the architecture is evaluated.
 *
 * The full evaluation surface in one compact table: each dimension, what it is
 * meant to reveal, and its current status. Every row is sourced from the
 * benchmark dataset and every one reads "Pending validation" today — no number
 * is rendered until it has been verified against a documented baseline. Links
 * to the Benchmarks page for the full framework.
 */
export function ResearchEvaluationSection() {
  const rows = DIMENSIONS.map((dimension) => {
    const metric = benchmarks.find((b) => b.id === dimension.benchmarkId)
    return {
      label: dimension.label,
      purpose: metric?.description ?? '',
      status: statusLabel(metric ?? benchmarks[0]),
      pending: (metric?.status ?? 'pending') !== 'available' || metric?.avikrat === null,
    }
  })

  return (
    <TechSectionShell
      id="evaluation"
      index="05"
      label="Evaluation"
      title="No numbers without conditions."
      titleClassName="text-[clamp(1.6rem,5.6vw,3.7rem)]! sm:text-[clamp(2.2rem,5vw,3.5rem)]! lg:text-[clamp(44px,3.8vw,56px)]!"
      surface={RESEARCH_SURFACE}
    >
      <p className="max-w-[640px] text-[15px] leading-[1.75] text-[#A1A9BF] text-pretty">
        AVIKRAT evaluates the persistent-state architecture against a
        conventional inference baseline. Each dimension is measured under
        documented conditions, so a result can be reproduced rather than
        asserted.
      </p>

      {/* Desktop / tablet — table */}
      <div className="mt-12 hidden sm:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.12]">
              <th
                scope="col"
                className="py-4 pr-6 font-mono text-[10px] font-normal tracking-[0.2em] text-[#6C7A99] uppercase"
              >
                Evaluation dimension
              </th>
              <th
                scope="col"
                className="py-4 pr-6 font-mono text-[10px] font-normal tracking-[0.2em] text-[#6C7A99] uppercase"
              >
                What it evaluates
              </th>
              <th
                scope="col"
                className="py-4 pr-6 text-right font-mono text-[10px] font-normal tracking-[0.2em] text-[#6C7A99] uppercase"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-white/[0.06]">
                <td className="py-5 pr-6 align-top">
                  <span className="font-display text-[15px] leading-snug font-normal text-[#F7F8FF] sm:text-base">
                    {row.label}
                  </span>
                </td>
                <td className="max-w-[420px] py-5 pr-6 align-top">
                  <span className="text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                    {row.purpose}
                  </span>
                </td>
                <td className="py-5 pr-6 align-top text-right">
                  <StatusPill pending={row.pending} label={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile — stacked */}
      <ul className="mt-10 space-y-px sm:hidden">
        {rows.map((row) => (
          <li key={row.label} className="border-t border-white/[0.06] py-5">
            <div className="flex items-start justify-between gap-4">
              <span className="font-display text-[15px] leading-snug font-normal text-[#F7F8FF]">
                {row.label}
              </span>
              <StatusPill pending={row.pending} label={row.status} />
            </div>
            <p className="mt-2 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
              {row.purpose}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button to="/benchmarks" variant="outline" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            Explore the evaluation framework
          </span>
        </Button>
        <p className="max-w-[380px] font-mono text-[9px] leading-[1.9] tracking-[0.14em] text-[#5D6784] uppercase sm:text-[10px]">
          Unavailable results are labelled pending validation — never estimated.
        </p>
      </div>
    </TechSectionShell>
  )
}

function StatusPill({ pending, label }: { pending: boolean; label: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase ${
        pending
          ? 'border-[#242A40] bg-white/[0.02] text-[#6C7A99]'
          : 'border-[#398BFF]/30 bg-[#398BFF]/10 text-[#9FB3FF]'
      }`}
    >
      {label}
    </span>
  )
}
