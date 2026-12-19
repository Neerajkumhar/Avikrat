import { Section } from '../layout/Section'

const STREAMS = [
  {
    header: '01 — Existing models',
    title: 'Existing Models',
    body: 'Explore the architecture with existing language models rather than presenting AVIKRAT as a replacement model.',
    core: false,
  },
  {
    header: '02 — Persistent state',
    title: 'Persistent State',
    body: 'Investigate how historical information can be represented and retained across inference steps.',
    core: true,
  },
  {
    header: '03 — Validation first',
    title: 'Validation First',
    body: 'Evaluate memory, compute, latency, throughput, and output quality before making performance claims.',
    core: false,
  },
] as const

export function CompatibilitySection() {
  return (
    <Section tone="glass" id="scope" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            04 — Compatibility & scope
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.3rem,5.4vw,3.5rem)] sm:text-[clamp(2rem,5vw,3.5rem)] lg:text-[clamp(40px,3.8vw,58px)]">
          Designed around the inference layer.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The research direction treats the inference architecture — not any particular model — as the layer being designed.
          What follows is scope, not a spec sheet.
        </p>

        <div className="mt-14 grid gap-px overflow-hidden border border-border sm:grid-cols-2 xl:grid-cols-3">
          {STREAMS.map((stream) => (
            <div key={stream.header} className="glass-panel p-6 sm:p-8">
              <p className="font-mono text-[9px] tracking-[0.22em] text-text-muted uppercase">{stream.header}</p>
              <h3
                className={`mt-5 font-display text-2xl leading-tight font-normal tracking-[-0.02em] sm:text-[26px] ${stream.core ? 'text-accent' : 'text-text-primary'}`}
              >
                {stream.title}
              </h3>
              <p className="mt-4 max-w-[340px] text-sm leading-[1.7] text-text-secondary text-pretty">{stream.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-[640px] font-mono text-[9px] leading-[1.9] tracking-[0.12em] text-text-muted uppercase">
          These are research goals, not implemented capabilities. No supported-model
          list, compatibility matrix, production integration, API, or deployment
          guarantee is claimed here.
        </p>
      </div>
    </Section>
  )
}
