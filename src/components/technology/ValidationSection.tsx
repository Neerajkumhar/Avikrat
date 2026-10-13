import { TechSectionShell } from './TechSectionShell'

const DIMENSIONS = [
  {
    index: '01',
    name: 'Memory footprint',
    description: 'Working memory used per inference step under comparable conditions.',
  },
  {
    index: '02',
    name: 'Inference cost',
    description: 'Compute incurred per step as interaction length grows.',
  },
  {
    index: '03',
    name: 'Tokens per second',
    description: 'Throughput on a fixed workload.',
  },
  {
    index: '04',
    name: 'Time to first token',
    description: 'Latency before the first token of a response.',
  },
  {
    index: '05',
    name: 'Long-context behavior',
    description: 'How output quality holds as interaction length grows.',
  },
  {
    index: '06',
    name: 'Output quality retention',
    description: 'Whether the retained state preserves output quality.',
  },
]

/**
 * Section 05 — evidence, honestly.
 *
 * The evaluation bench reads like instrument readouts: dimension, what is
 * observed, and a status cell. Nothing is green. Every metric is reported as
 * pending validation, consistent with the data layer (models.ts / benchmarks.ts
 * carry no measured values yet), so the page sells the architecture and never
 * pretends it has results.
 */
export function ValidationSection() {
  return (
    <TechSectionShell
      id="evidence"
      index="04"
      label="Evidence"
      title="Architecture first. Evidence next."
      lede="The evaluation tracks dimensions where carried-forward context dominates the cost profile. Every figure here is pending validation against a defined protocol."
    >
      <div className="rounded-[2px] border border-white/[0.06]">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-4 py-3 sm:px-6">
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#67728C] uppercase sm:text-[10px]">
            Evaluation bench
          </p>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#B9A45C] uppercase sm:text-[10px]">
            Pending — not yet measured
          </p>
        </div>

        {/* Column headers */}
        <div className="hidden border-b border-white/[0.06] px-6 py-2 sm:grid sm:grid-cols-12 sm:gap-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#5D6784] uppercase sm:col-span-4">
            Dimension
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#5D6784] uppercase sm:col-span-6">
            What we look at
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#5D6784] uppercase sm:col-span-2 sm:text-right">
            Status
          </p>
        </div>

        {DIMENSIONS.map((d) => (
          <div
            key={d.index}
            className="border-b border-white/[0.05] px-4 py-4 sm:grid sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-6 sm:py-[18px] last:border-b-0"
          >
            <div className="flex items-baseline gap-3 sm:col-span-4">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#5A6789]">
                {d.index}
              </span>
              <h3 className="text-sm font-medium text-white sm:text-[15px]">
                {d.name}
              </h3>
            </div>

            <p className="mt-1 text-[13px] leading-[1.6] text-[#8A96A8] sm:col-span-6 sm:mt-0">
              {d.description}
            </p>

            <div className="mt-3 sm:col-span-2 sm:mt-0 sm:flex sm:justify-end">
              <span className="inline-flex items-center gap-2 rounded-[1px] border border-[#2A3350] bg-white/[0.02] px-2 py-1">
                <span
                  aria-hidden="true"
                  className="h-[5px] w-[5px] rounded-[1px] bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]"
                />
                <span className="font-mono text-[9px] tracking-[0.14em] text-[#B9C4DD] uppercase">
                  Pending validation
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 max-w-[620px] text-[13px] leading-[1.7] text-[#67728C]">
        The protocol compares AVIKRAT inference against a conventional baseline
        using the same underlying model. No measured figures have been published
        yet — results appear in this table when they have been verified.
      </p>
    </TechSectionShell>
  )
}