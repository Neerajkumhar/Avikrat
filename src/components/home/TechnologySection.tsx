import { Section } from '../layout/Section'

const PIPELINE = [
  { index: '01', title: 'Global context', body: 'Historical information enters the system.' },
  {
    index: '02',
    title: 'Process once',
    body: 'Broader context is processed without repeatedly carrying everything forward.',
  },
  {
    index: '03',
    title: 'Persistent state',
    body: 'A compact representation is retained across inference.',
    featured: true,
  },
  {
    index: '04',
    title: 'Local decode',
    body: 'Recent context interacts with the retained state.',
  },
  { index: '05', title: 'Next token', body: '' },
]

export function TechnologySection() {
  return (
    <Section tone="sunken" id="technology">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <header className="max-w-[820px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-accent" />
            <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase ">
              03 — Technology
            </p>
          </div>

          <h2 className="max-w-full font-display text-balance font-semibold leading-[1.04] tracking-[-0.028em] text-text-primary text-[clamp(2rem,6vw,2.75rem)] lg:text-[clamp(2.5rem,3.4vw,3.25rem)]">
            Persistent state for long-running{' '}
            <span className="text-accent">AI.</span>
          </h2>
          <p className="mt-6 max-w-[640px] text-[16px] leading-[1.7] text-text-secondary sm:text-[17px]">
            AVIKRAT is researching an inference architecture designed to
            separate historical information from the active local context used
            during decoding.
          </p>
        </header>

        <div className="mt-12 sm:mt-14 lg:mt-16">
          <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {PIPELINE.map((stage) => (
              <li key={stage.index} className={`border-t-2 pt-6 ${stage.featured ? 'border-accent' : 'border-border'}`}>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-medium tracking-[0.14em] text-accent">
                    {stage.index}
                  </span>
                  {stage.featured && (
                    <span className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                      Core
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.01em] text-text-primary">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[34ch] text-sm leading-6 text-text-secondary">
                  {stage.body || 'The model produces the next token from the updated state.'}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
