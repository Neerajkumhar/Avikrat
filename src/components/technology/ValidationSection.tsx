import { Section } from '../layout/Section'

const DIMENSIONS = [
  { index: '01', name: 'Memory footprint', description: 'Working memory used per inference step under comparable conditions.' },
  { index: '02', name: 'Inference cost', description: 'Compute incurred per step as interaction length grows.' },
  { index: '03', name: 'Tokens per second', description: 'Throughput on a fixed workload.' },
  { index: '04', name: 'Time to first token', description: 'Latency before the first token of a response.' },
  { index: '05', name: 'Long-context behavior', description: 'How output quality holds as interaction length grows.' },
  { index: '06', name: 'Output quality retention', description: 'Whether the retained state preserves output quality.' },
]

export function ValidationSection() {
  return (
    <Section tone="sunken" id="evidence" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            04 — Evidence
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          Architecture first. Evidence next.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The evaluation tracks dimensions where carried-forward context dominates the cost profile.
          Every figure here is pending validation against a defined protocol.
        </p>

        <div className="mt-10 border border-border rounded-xl overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
            <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase sm:text-[10px]">Evaluation bench</p>
            <p className="font-mono text-[9px] tracking-[0.2em] text-accent uppercase sm:text-[10px]">Pending — not yet measured</p>
          </div>

          <div className="hidden border-b border-border px-6 py-2 sm:grid sm:grid-cols-12 sm:gap-6">
            <p className="font-mono text-[10px] tracking-[0.2em] text-text-muted uppercase sm:col-span-4">Dimension</p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-text-muted uppercase sm:col-span-6">What we look at</p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-text-muted uppercase sm:col-span-2 sm:text-right">Status</p>
          </div>

          {DIMENSIONS.map((d) => (
            <div key={d.index} className="border-b border-border px-4 py-4 sm:grid sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-6 sm:py-[18px] last:border-b-0">
              <div className="flex items-baseline gap-3 sm:col-span-4">
                <span className="font-mono text-[10px] tracking-[0.16em] text-text-muted">{d.index}</span>
                <h3 className="text-sm font-medium text-text-primary sm:text-[15px]">{d.name}</h3>
              </div>

              <p className="mt-1 text-[13px] leading-[1.6] text-text-secondary sm:col-span-6 sm:mt-0">{d.description}</p>

              <div className="mt-3 sm:col-span-2 sm:mt-0 sm:flex sm:justify-end">
                <span className="inline-flex items-center gap-2 rounded-[1px] border border-border px-2 py-1">
                  <span aria-hidden="true" className="h-[5px] w-[5px] rounded-[1px] bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]" />
                  <span className="font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">Pending validation</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-[620px] text-[13px] leading-[1.7] text-text-secondary">
          The protocol compares AVIKRAT inference against a conventional baseline
          using the same underlying model. No measured figures have been published
          yet — results appear in this table when they have been verified.
        </p>
      </div>
    </Section>
  )
}
