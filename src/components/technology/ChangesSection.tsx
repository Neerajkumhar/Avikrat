import { TechSectionShell } from './TechSectionShell'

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

/**
 * Section 04 — what changes.
 *
 * Three editorial columns separated by hairlines. The middle column carries the
 * thesis; the outer two frame it (the constraint it answers, the operational
 * shape that follows). No card boxes, no icons — type and rules carry the
 * argument.
 */
export function ChangesSection() {
  return (
    <TechSectionShell
      id="what-changes"
      index="03"
      label="What changes"
      title="A different way to carry context."
      lede="The same model, the same assistant — but the history no longer needs to travel with every token it produces."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-white/[0.06]">
        {COLUMNS.map((col) => (
          <article key={col.index} className="lg:pr-10 lg:pl-10 lg:first:pl-0 lg:last:pr-0">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`h-[3px] w-[3px] ${
                  col.tone === 'electric'
                    ? 'bg-[#286BFF] shadow-[0_0_8px_rgba(40,107,255,0.9)]'
                    : 'bg-[#44507A]'
                }`}
              />
              <p
                className={`font-mono text-[9px] tracking-[0.22em] uppercase sm:text-[10px] ${
                  col.tone === 'electric' ? 'text-[#9BB1FF]' : 'text-[#67728C]'
                }`}
              >
                {col.index} — {col.kicker}
              </p>
            </div>

            <h3
              className={`mt-5 font-display text-balance text-2xl leading-[1.08] font-normal tracking-[-0.02em] sm:text-3xl ${
                col.tone === 'electric' ? 'text-white' : 'text-white/80'
              }`}
            >
              {col.headline}
            </h3>

            <p className="mt-4 text-[13px] leading-[1.7] text-[#8A96A8] sm:text-sm">
              {col.lede}
            </p>

            <ul className="mt-6">
              {col.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-white/[0.05] py-3 first:border-t-0"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-[7px] h-[3px] w-[3px] shrink-0 ${
                      col.tone === 'electric'
                        ? 'bg-[#286BFF]'
                        : 'bg-[#3A4460]'
                    }`}
                  />
                  <p className="text-[13px] leading-[1.6] text-[#B9C4DD] sm:text-sm">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-10 font-mono text-[9px] tracking-[0.18em] text-[#5D6784] uppercase sm:text-[10px]">
        Maps to two research axes — memory efficiency and inference economics
      </p>
    </TechSectionShell>
  )
}