import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { QWEN_SURFACE } from './qwenSurface'
import { models } from '../../data/models'
import type { DataStatus, Metric } from '../../types'

const model = models[0]

const ROWS: { metric: string; evaluates: string; m: Metric }[] = [
  {
    metric: 'Memory footprint',
    evaluates: 'Memory required to sustain inference as context and session length grow.',
    m: model.metrics.memory,
  },
  {
    metric: 'Time to first token',
    evaluates: 'Latency before the first token of a response is produced.',
    m: model.metrics.ttft,
  },
  {
    metric: 'Generation throughput',
    evaluates: 'Tokens produced per second under documented evaluation conditions.',
    m: model.metrics.tokensPerSecond,
  },
  {
    metric: 'Inference cost',
    evaluates: 'Compute and infrastructure cost to run inference under comparable conditions.',
    m: model.metrics.inferenceCost,
  },
  {
    metric: 'Long-context behavior',
    evaluates: 'How the system behaves as accumulated context grows during a session.',
    m: model.contextLength,
  },
  {
    metric: 'Output quality retention',
    evaluates: 'Quality of generated output compared with a conventional inference baseline.',
    m: { value: null, unit: null, status: model.benchmarkStatus },
  },
]

const STATUS_CONFIG: Record<DataStatus, { label: string; cls: string; dot: string }> = {
  available: {
    label: 'Verified',
    cls: 'border-[#398BFF]/40 bg-[#398BFF]/[0.06] text-[#9FB3FF]',
    dot: 'bg-[#398BFF] shadow-[0_0_8px_rgba(57,143,255,0.7)]',
  },
  pending: {
    label: 'Pending validation',
    cls: 'border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] text-[#C9B368]',
    dot: 'bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]',
  },
  research: {
    label: 'Research stage',
    cls: 'border-[#8657FF]/40 bg-[#8657FF]/[0.06] text-[#C6B9FF]',
    dot: 'bg-[#8657FF] shadow-[0_0_8px_rgba(134,87,255,0.7)]',
  },
}

/**
 * Only a verified, non-null value is ever rendered as a number. Anything else
 * falls through to the status tag — the same rule the Models page states.
 */
function MetricCell({ m }: { m: Metric }) {
  const config = STATUS_CONFIG[m.status]

  if (m.status === 'available' && m.value !== null) {
    return (
      <span className="font-mono text-[11px] tracking-[0.08em] text-[#F7F8FF]">
        {m.value}
        {m.unit ? ` ${m.unit}` : ''}
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center gap-2 rounded-[1px] border px-2.5 py-1 ${config.cls}`}>
      <span aria-hidden="true" className={`h-[5px] w-[5px] rounded-[1px] ${config.dot}`} />
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">{config.label}</span>
    </span>
  )
}

/**
 * Section 04 — the evaluation framework.
 *
 * Six dimensions mapped to the model's real metric slots. No row shows a
 * figure because none exists yet: every cell renders through the status path,
 * so the table is honest by construction. Mobile drops the table for a stacked
 * list so nothing needs horizontal scrolling.
 */
export function EvaluationFrameworkSection() {
  return (
    <TechSectionShell
      id="evaluation"
      index="04"
      label="Evaluation framework"
      tone="raised"
      title="Measure the system, not the promise."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      lede="These are the dimensions the evaluation framework is built to measure. Results appear only when they are verified — until then, every row reflects its actual status."
      surface={{ base: QWEN_SURFACE.base, raised: QWEN_SURFACE.secondary, accent: QWEN_SURFACE.accent }}
    >
      {/* Desktop / tablet: table */}
      <div className="hidden md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-white/[0.14]">
              <th className="w-[26%] pb-4 text-left font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
                Metric
              </th>
              <th className="w-[46%] pb-4 text-left font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
                What it evaluates
              </th>
              <th className="w-[28%] pb-4 text-left font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
                Current status
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.metric} className="border-b border-white/[0.06] align-top">
                <td className="py-6 pr-8">
                  <span className="font-display text-[17px] leading-tight font-normal tracking-[-0.01em] text-[#F7F8FF]">
                    {row.metric}
                  </span>
                </td>
                <td className="py-6 pr-8">
                  <p className="max-w-[440px] text-[13px] leading-[1.6] text-[#A1A9BF]">
                    {row.evaluates}
                  </p>
                </td>
                <td className="py-6">
                  <MetricCell m={row.m} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked rows */}
      <ul className="md:hidden">
        {ROWS.map((row) => (
          <li key={row.metric} className="border-t border-white/[0.08] py-6 first:border-t-0 first:pt-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-display text-[17px] leading-tight font-normal tracking-[-0.01em] text-[#F7F8FF]">
                {row.metric}
              </span>
              <MetricCell m={row.m} />
            </div>
            <p className="mt-3 max-w-[440px] text-[13px] leading-[1.6] text-[#A1A9BF]">
              {row.evaluates}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.06] pt-8">
        <p className="max-w-[460px] font-mono text-[9px] leading-[1.8] tracking-[0.12em] text-[#5D6784] uppercase">
          Full methodology, definitions, and measurement conditions live on the
          Benchmarks page.
        </p>
        <Button to="/benchmarks" variant="outline" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            View the Benchmarks
          </span>
        </Button>
      </div>
    </TechSectionShell>
  )
}
