import { Section } from '../layout/Section'

const POINTS = [
  { id: 'workload', index: 'A', title: 'The workload', body: 'What the system is doing over time — the shape and duration of the work, and where context accumulates as it runs.' },
  { id: 'constraint', index: 'B', title: 'The constraint', body: 'The limit you are working against — memory, latency, cost, or the scale at which the system has to run.' },
  { id: 'question', index: 'C', title: 'The question', body: 'What you are trying to decide, understand, or build. A precise question is the most useful part of a message.' },
]

export function BeforeYouReachOutSection() {
  return (
    <Section tone="glass" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            02 — Before you reach out
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          A little context goes a long way.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          A short, specific message is easier to act on than a long, general one.
          Three things make the difference.
        </p>

        <div className="mt-14 grid gap-px overflow-hidden border border-border sm:grid-cols-3">
          {POINTS.map((point) => (
            <article key={point.id} className="glass-panel p-6 sm:p-8">
              <span className="font-mono text-[11px] tracking-[0.2em] text-accent">{point.index}</span>
              <h3 className="mt-5 font-display text-xl tracking-[-0.01em] text-text-primary">{point.title}</h3>
              <p className="mt-3 text-sm leading-[1.7] text-text-secondary text-pretty">{point.body}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-[620px] text-sm leading-[1.7] text-text-secondary text-pretty">
          You do not need a formal brief. A clear description of the workload,
          the constraint, and the question is enough to begin.
        </p>
      </div>
    </Section>
  )
}
