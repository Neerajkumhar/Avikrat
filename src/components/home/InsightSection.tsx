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
    <Section tone="glass" id="insight" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <h2 className="font-display text-2xl font-normal leading-[0.98] tracking-[-0.02em] text-balance text-text-primary sm:text-3xl lg:text-[clamp(38px,4.6vw,56px)]">
            Carry forward what matters, not the entire history.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Process historical information into a compact persistent state, so
            inference can focus on what is happening now.
          </p>
        </header>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-5 lg:gap-10">
          {INSIGHT_STEPS.map((step, index) => (
            <li key={step.title} className="glass-panel p-8 sm:p-10">
              <span className="font-mono text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-lg font-medium tracking-tight text-text-primary sm:text-xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
