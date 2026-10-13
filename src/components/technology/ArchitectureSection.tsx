import { TechSectionShell } from './TechSectionShell'

const STAGES = [
  {
    index: '01',
    title: 'Global context',
    body: 'Historical information enters the system.',
  },
  {
    index: '02',
    title: 'Process once',
    body: 'Broader context is processed into a representation.',
  },
  {
    index: '03',
    title: 'Persistent state',
    body: 'A compact representation is retained.',
    core: true,
  },
  {
    index: '04',
    title: 'Local decode',
    body: 'Recent context interacts with the retained state.',
  },
  {
    index: '05',
    title: 'Next token',
    body: 'The model produces its next token.',
  },
]

/**
 * Section 03 — the pipeline.
 *
 * The "state rail": one continuous conduit carries the retained state from
 * history, through compression, to decoding. The rail is a horizontal hairline
 * with traveling dashes on desktop and a vertical spine on mobile; station 03
 * is the compact core the whole architecture turns on.
 */
export function ArchitectureSection() {
  return (
    <TechSectionShell
      id="architecture"
      index="02"
      label="Architecture"
      tone="raised"
      title="From context to persistent state."
      lede="The pipeline processes a history into a representation, retains it across inference, and decodes against the recent local context — without re-reading the beginning of the conversation."
    >
      {/* Desktop rail behind the station grid */}
      <div aria-hidden="true" className="relative hidden md:block">
        <div className="absolute top-[31px] right-0 left-0">
          <div className="h-px w-full bg-[#1C2740]" />
          <div
            className="absolute inset-y-0 left-0 h-px w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(40,107,255,0.9) 0 4px, transparent 4px 26px)',
              animation: 'avikrat-rail 1.1s linear infinite',
            }}
          />
          <span className="absolute -right-px -top-1.5 h-0 w-0 border-y-4 border-y-transparent border-l-[6px] border-l-[#286BFF]" />
        </div>
      </div>

      {/* Mobile vertical rail */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[7px] hidden w-px bg-[#1C2740] md:hidden"
      />

      <ol className="relative grid grid-cols-1 gap-3 pl-8 sm:gap-4 md:grid-cols-5 md:gap-4 md:pl-0 lg:gap-6">
        {STAGES.map((stage) => (
          <li key={stage.index} className="relative min-w-0">
            {/* Mobile marker on the vertical spine */}
            <span
              aria-hidden="true"
              className={`absolute top-7 -left-[27px] h-[5px] w-[5px] md:hidden ${
                stage.core
                  ? 'bg-[#55A6FF] shadow-[0_0_10px_rgba(85,166,255,0.9)]'
                  : 'bg-[#44507A]'
              }`}
            />
            {/* Desktop marker on the rail */}
            <span
              aria-hidden="true"
              className={`absolute top-8 left-1/2 hidden h-[7px] w-[7px] -translate-x-1/2 md:block ${
                stage.core
                  ? 'bg-[#55A6FF] shadow-[0_0_12px_rgba(85,166,255,0.9)]'
                  : 'bg-[#44507A]'
              }`}
            />

            <article
              className={`relative h-full min-h-[168px] rounded-[2px] border px-4 py-5 sm:px-5 md:pt-14 ${
                stage.core
                  ? 'border-transparent bg-[#0A0D1B] [border-image:linear-gradient(90deg,#55A6FF,#8657FF)_1] shadow-[0_0_28px_rgba(40,107,255,0.18)]'
                  : 'border-white/[0.06] bg-white/[0.015]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] ${
                    stage.core ? 'text-[#9BB1FF]' : 'text-[#5A6789]'
                  }`}
                >
                  {stage.index}
                </span>
                {stage.core ? (
                  <span className="font-mono text-[8px] tracking-[0.18em] rounded-[1px] border border-[#55A6FF]/40 bg-[#55A6FF]/10 px-1.5 py-0.5 text-[#B6C2FF] uppercase">
                    Core
                  </span>
                ) : null}
              </div>

              <h3 className="mt-5 font-display text-lg leading-none font-normal text-white">
                {stage.title}
              </h3>
              <p
                className={`mt-2 text-[13px] leading-[1.6] ${
                  stage.core ? 'text-[#B9C4DD]' : 'text-[#8A96A8]'
                }`}
              >
                {stage.body}
              </p>
            </article>
          </li>
        ))}
      </ol>

      <p className="mt-10 hidden items-center gap-3 font-mono text-[9px] tracking-[0.18em] text-[#5D6784] uppercase md:flex sm:text-[10px]">
        <span className="h-[3px] w-[3px] bg-[#286BFF]" />
        One conduit — four transitions — one retained state
      </p>
    </TechSectionShell>
  )
}