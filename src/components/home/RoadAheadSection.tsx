import { Section } from '../layout/Section'

const STAGES = [
  { label: 'Model execution', detail: 'Qwen3-1.7B served through the AVIKRAT runtime.', current: true },
  { label: 'Persistent state', detail: 'Accumulated context carried as compact state.', current: false },
  { label: 'Efficient inference', detail: 'Per-step work held roughly bounded as sessions grow.', current: false },
  { label: 'Deployment', detail: 'Serving, observability and operational reliability.', current: false },
  { label: 'Global infrastructure', detail: 'Broader inference infrastructure, built from India.', current: false },
] as const

function Node({ current }: { current: boolean }) {
  return current ? (
    <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-accent shadow-[0_0_14px_rgba(0,113,227,0.5)]" />
  ) : (
    <span aria-hidden="true" className="block h-3 w-3 rounded-full border border-text-muted bg-surface-raised" />
  )
}

export function RoadAheadSection() {
  return (
    <Section tone="glass" id="road-ahead" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            08 — Direction of travel
          </p>
        </div>
        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          From efficient inference to global AI infrastructure.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The path the research points toward. Only the first stage is current;
          every stage after it is an intention, not a delivered milestone.
        </p>

        <div className="mt-14 border border-border bg-surface-raised">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-5 py-3">
            <span className="font-mono text-[10px] tracking-[0.22em] text-text-muted uppercase">Systems progression</span>
            <span className="flex items-center gap-5 font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent" />
                Current focus
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-text-muted" />
                Direction of travel
              </span>
            </span>
          </div>

          <div className="hidden px-6 py-10 md:block">
            <ol className="relative grid grid-cols-5 gap-4">
              <div aria-hidden="true" className="absolute top-[36px] right-0 left-0 h-px bg-border" />
              {STAGES.map((stage, i) => (
                <li key={stage.label} className="flex flex-col">
                  <span className="block h-4 font-mono text-[11px] tabular-nums text-text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="relative mt-3 flex h-4 items-center"><Node current={stage.current} /></span>
                  <h3 className={`mt-5 text-sm font-medium tracking-tight ${stage.current ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {stage.label}
                  </h3>
                  <p className="mt-2 max-w-[15rem] text-xs leading-5 text-text-secondary text-pretty">{stage.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="md:hidden">
            <ol className="ml-6 border-l border-border py-2">
              {STAGES.map((stage, i) => (
                <li key={stage.label} className="relative py-4 pl-6">
                  <span className="absolute top-5 -left-[6.5px]"><Node current={stage.current} /></span>
                  <span className="block font-mono text-[11px] tabular-nums text-text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={`mt-1 text-sm font-medium tracking-tight ${stage.current ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {stage.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-text-secondary text-pretty">{stage.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-border px-5 py-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase">
              Stage 01 is current. Stages 02–05 are not yet delivered.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
