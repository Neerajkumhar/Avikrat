import { Section } from '../layout/Section'

const INSIGHT_STEPS = [
  {
    title: 'Historical context',
    description:
      'Long-running work creates more history than a model should need to revisit at every step.',
  },
  {
    title: 'Process once',
    description:
      'AVIKRAT turns useful information from that history into a persistent representation.',
  },
  {
    title: 'Compact state',
    description:
      'A concise state carries forward what matters without keeping the full history active.',
  },
  {
    title: 'Recent context',
    description:
      'New input is considered alongside the retained state, keeping current work in focus.',
  },
  {
    title: 'Inference',
    description:
      'The model can continue from recent context and persistent state instead of replaying everything.',
  },
]

export function InsightSection() {
  return (
    <Section tone="glass" id="insight">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <header className="mb-14 max-w-3xl sm:mb-16">
          <p className="eyebrow mb-7">02 - The insight</p>
          <h2 className="font-display font-semibold leading-[1.04] tracking-[-0.028em] text-balance text-text-primary text-[clamp(2rem,6vw,2.75rem)] lg:text-[clamp(2.5rem,3.4vw,3.25rem)]">
            Carry forward what matters, not the entire history.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-text-secondary sm:text-[17px]">
            Process historical information into a compact persistent state, so
            inference can focus on what is happening now.
          </p>
        </header>

        <ol className="border-t border-border">
          {INSIGHT_STEPS.map((step, index) => (
            <li key={step.title} className="grid gap-3 border-b border-border py-8 sm:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.4fr)] sm:items-baseline sm:gap-8">
              <span className="font-mono text-sm font-medium tracking-[0.14em] text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-text-primary sm:text-2xl">
                {step.title}
              </h3>
              <p className="max-w-xl text-[15px] leading-[1.7] text-text-secondary sm:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
