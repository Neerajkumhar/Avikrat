import { Section } from '../layout/Section'

const STAGES = [
  { index: '01', title: 'Global context', body: 'Historical information enters the system.' },
  { index: '02', title: 'Process once', body: 'Broader context is processed into a representation.' },
  { index: '03', title: 'Persistent state', body: 'A compact representation is retained.', core: true },
  { index: '04', title: 'Local decode', body: 'Recent context interacts with the retained state.' },
  { index: '05', title: 'Next token', body: 'The model produces its next token.' },
]

export function ArchitectureSection() {
  return (
    <Section tone="glass" id="architecture" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            02 — Architecture
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          From context to persistent state.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The pipeline processes a history into a representation, retains it across inference,
          and decodes against the recent local context — without re-reading the beginning of the conversation.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4">
          <img
            src="/img/02-technology-flow.svg"
            alt="Five-step inference flow: global context, process once, persistent state, local decode, next token."
            width={1800}
            height={520}
            className="w-full max-w-[900px] shrink-0 opacity-90 hover:opacity-100 transition-opacity"
            loading="lazy"
            decoding="async"
          />
          <p className="mt-3 text-[11px] leading-relaxed text-text-muted text-center sm:text-[12px]">
            Five-step persistent-state inference flow — conceptual diagram, validation in progress.
          </p>
        </div>

        <ol className="mt-14 relative grid grid-cols-1 gap-3 pl-8 sm:gap-4 md:grid-cols-5 md:gap-4 md:pl-0 lg:gap-6">
          {STAGES.map((stage) => (
            <li key={stage.index} className="relative min-w-0">
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[27px] h-[5px] w-[5px] rounded-full md:hidden ${stage.core ? 'bg-accent shadow-[0_0_10px_rgba(0,113,227,0.5)]' : 'bg-border'}`}
              />
              <span
                aria-hidden="true"
                className={`absolute top-8 left-1/2 h-[7px] w-[7px] rounded-full -translate-x-1/2 md:block ${stage.core ? 'bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]' : 'bg-border'}`}
              />

              <article
                className={`relative h-full min-h-[168px] rounded-xl border p-4 py-5 sm:px-5 md:pt-14 ${stage.core ? 'border-accent bg-accent/5' : 'border-border bg-surface-raised'}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[10px] tracking-[0.18em] ${stage.core ? 'text-accent' : 'text-text-muted'}`}>
                    {stage.index}
                  </span>
                  {stage.core && (
                    <span className="font-mono text-[8px] tracking-[0.18em] rounded-[1px] border border-accent/40 bg-accent/10 px-1.5 py-0.5 text-accent uppercase">Core</span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg leading-none font-normal text-text-primary">{stage.title}</h3>
                <p className={`mt-2 text-[13px] leading-[1.6] ${stage.core ? 'text-text-primary' : 'text-text-secondary'}`}>
                  {stage.body}
                </p>
              </article>
            </li>
          ))}
        </ol>

        <p className="mt-10 hidden md:flex items-center gap-3 font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase sm:text-[10px]">
          <span className="h-[3px] w-[3px] rounded-full bg-accent" />
          One conduit — four transitions — one retained state
        </p>
      </div>
    </Section>
  )
}
