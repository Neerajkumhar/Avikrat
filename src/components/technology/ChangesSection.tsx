import { Section } from '../layout/Section'

const COLUMNS = [
  {
    index: '01',
    kicker: 'Conventional inference',
    headline: 'Everything repeats.',
    lede: 'The full history is re-included on every step, so the working set grows with the conversation.',
    items: [
      'Historical context is re-supplied at each step.',
      'Working memory scales with interaction length.',
      'Context and compute share a single budget.',
    ],
    tone: 'muted',
  },
  {
    index: '02',
    kicker: 'AVIKRAT research',
    headline: 'Only what changed is decoded.',
    lede: 'History is compressed once; decoding reads a compact state plus a short local window.',
    items: [
      'Historical information is processed into a representation.',
      'A compact state persists across inference steps.',
      'Decoding runs against state and recent context alone.',
    ],
    tone: 'electric',
  },
  {
    index: '03',
    kicker: 'Operationally',
    headline: 'A bounded working set.',
    lede: 'The design holds memory separately from active context, so neither is forced to carry the other.',
    items: [
      'Each step works against a bounded set.',
      'Retained state and active context stay distinct.',
      'Long-running systems carry less forward.',
    ],
    tone: 'neutral',
  },
]

export function ChangesSection() {
  return (
    <Section tone="sunken" id="what-changes" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            03 — What changes
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          A different way to carry context.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The same model, the same assistant — but the history no longer needs to travel with every token it produces.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4">
          <img
            src="/img/03-memory-comparison.svg"
            alt="Conceptual comparison of memory usage between conventional and persistent-state inference."
            width={1600}
            height={900}
            className="w-full max-w-[800px] shrink-0 opacity-90 hover:opacity-100 transition-opacity"
            loading="lazy"
            decoding="async"
          />
          <p className="mt-3 text-[11px] leading-relaxed text-text-muted text-center sm:text-[12px]">
            Conceptual comparison — implementation and performance remain under evaluation. Not measured data.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-border">
          {COLUMNS.map((col) => (
            <article key={col.index} className="lg:pr-10 lg:pl-10 lg:first:pl-0 lg:last:pr-0">
              <div className="flex items-center gap-3">
                <span
                  className={`h-[3px] w-[3px] rounded-full ${col.tone === 'electric' ? 'bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]' : 'bg-border'}`}
                />
                <p
                  className={`font-mono text-[9px] tracking-[0.22em] uppercase sm:text-[10px] ${col.tone === 'electric' ? 'text-accent' : 'text-text-muted'}`}
                >
                  {col.index} — {col.kicker}
                </p>
              </div>

              <h3 className={`mt-5 font-display text-balance text-2xl leading-[1.08] font-normal tracking-[-0.02em] sm:text-3xl ${col.tone === 'electric' ? 'text-text-primary' : 'text-text-secondary'}`}>
                {col.headline}
              </h3>

              <p className="mt-4 text-[13px] leading-[1.7] text-text-secondary sm:text-sm">{col.lede}</p>

              <ul className="mt-6 space-y-4">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 pt-3 border-t border-border first:border-t-0 first:pt-0 last:pb-0">
                    <span className={`mt-1 flex shrink-0 items-center justify-center w-4 h-4 rounded-full ${col.tone === 'electric' ? 'bg-accent text-accent-contrast' : 'bg-border text-text-primary'} text-[10px] font-medium`}>•</span>
                    <p className="text-[13px] leading-[1.6] text-text-secondary sm:text-sm">{item}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase sm:text-[10px]">
          Maps to two research axes — memory efficiency and inference economics
        </p>
      </div>
    </Section>
  )
}
