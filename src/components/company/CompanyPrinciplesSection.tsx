import { Section } from '../layout/Section'

const PRINCIPLES = [
  {
    id: 'evidence',
    title: 'Evidence over assumptions',
    body: 'We prefer measured results to intuition, and we label the difference between an idea and a verified outcome.',
  },
  {
    id: 'architecture',
    title: 'Architecture matters',
    body: 'How inference is structured has more long-run leverage than optimising inside a fixed design.',
  },
  {
    id: 'trade-offs',
    title: 'Measure the trade-offs',
    body: 'Efficiency is not a single number. We report accuracy, memory, latency, and cost together — including what each gains at the expense of.',
  },
  {
    id: 'iterate',
    title: 'Build, test, revise',
    body: 'Ideas earn their place by surviving implementation. We build small, test honestly, and revise when the evidence points elsewhere.',
  },
]

export function CompanyPrinciplesSection() {
  return (
    <Section tone="glass" id="principles" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            05 — Principles
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          What guides the work.
        </h2>

        <ol className="mt-14 grid border-t border-border sm:grid-cols-2">
          {PRINCIPLES.map((item, i) => (
            <li
              key={item.id}
              className={`border-b border-border py-8 sm:py-10 ${i % 2 === 0 ? 'sm:border-r sm:border-border sm:pr-10' : 'sm:pl-10'}`}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] tracking-[0.2em] text-accent">{`0${i + 1}`}</span>
                <h3 className="font-display text-[clamp(1.15rem,2.1vw,1.4rem)] tracking-[-0.01em] text-text-primary">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 max-w-[460px] pl-8 text-sm leading-[1.75] text-text-secondary text-pretty sm:text-[15px]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
