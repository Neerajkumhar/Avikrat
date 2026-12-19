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
    <Section tone="sunken" id="technology" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <header className="max-w-[820px]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
            <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
              03 — Technology
            </p>
          </div>

          <h2 className="max-w-full font-display text-balance font-normal leading-[1.02] tracking-[-0.02em] text-text-primary text-[clamp(2rem,5.5vw,2.5rem)] sm:text-[clamp(2.375rem,5.5vw,2.875rem)] lg:text-[clamp(2.75rem,3.75vw,3.625rem)]">
            Persistent state for long-running{' '}
            <span className="text-accent">AI.</span>
          </h2>
          <p className="mt-6 max-w-[670px] text-sm leading-[1.6] text-text-secondary sm:text-[15px]">
            AVIKRAT is researching an inference architecture designed to
            separate historical information from the active local context used
            during decoding.
          </p>
        </header>

        <div className="mt-12 sm:mt-14 lg:mt-16">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 lg:gap-8">
            {PIPELINE.map((stage) => (
              <li key={stage.index} className="glass-panel p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-3xl leading-none font-bold tracking-tight text-accent">
                    {stage.index}
                  </span>
                  {stage.featured && (
                    <span className="font-mono text-[8px] tracking-[0.16em] text-accent uppercase">
                      Core
                    </span>
                  )}
                </div>

                <h3 className="mt-7 text-xs font-semibold tracking-[0.1em] text-text-primary uppercase">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[34ch] text-[13px] leading-5 text-text-secondary">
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
