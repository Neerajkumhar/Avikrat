import { Section } from '../layout/Section'

const STAGES = [
  {
    id: 'challenge',
    title: 'The challenge',
    body: 'Long-context and long-running workloads raise difficult questions about memory use, context management, and the cost of inference.',
  },
  {
    id: 'question',
    title: 'The question',
    body: 'Must every step of inference continue to carry the same historical context, or can useful information be maintained in a more persistent representation?',
  },
  {
    id: 'direction',
    title: 'The research direction',
    body: 'AVIKRAT investigates persistent-state architectures and evaluates their behavior through simulation, implementation, and controlled experiments.',
  },
]

export function WhyAvikratSection() {
  return (
    <Section tone="sunken" id="why-avikrat" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            03 — Why AVIKRAT
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          The problem is not only the model. It is how inference is managed.
        </h2>

        <div className="mt-14 relative">
          <div aria-hidden="true" className="absolute top-4 left-0 hidden h-px w-full bg-border lg:block" />
          <ol className="grid gap-y-12 lg:grid-cols-3 lg:gap-x-10">
            {STAGES.map((stage, i) => (
              <li key={stage.id} className="relative">
                {i < STAGES.length - 1 && (
                  <span aria-hidden="true" className="absolute top-10 left-4 bottom-[-3rem] w-px bg-border lg:hidden" />
                )}
                <div className="flex items-center gap-4">
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border font-mono text-[11px] tracking-[0.1em] text-text-primary border-border bg-surface">
                    {`0${i + 1}`}
                  </span>
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-border lg:block" />
                </div>

                <h3 className="mt-6 font-display text-[clamp(1.25rem,2.4vw,1.55rem)] tracking-[-0.01em] text-text-primary">
                  {stage.title}
                </h3>
                <p className="mt-3 max-w-[420px] text-sm leading-[1.75] text-text-secondary text-pretty sm:text-[15px]">
                  {stage.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
