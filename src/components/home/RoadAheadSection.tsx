import { SectionShell } from './SectionShell'

/**
 * Systems progression. Only the first stage is drawn as reached; everything
 * after it is an outline on the same rail. The rendering carries the honesty
 * requirement: a filled node means "this is where we are", and nothing past it
 * is drawn as delivered.
 */
const STAGES = [
  {
    label: 'Model execution',
    detail: 'Qwen3-1.7B served through the AVIKRAT runtime.',
    current: true,
  },
  {
    label: 'Persistent state',
    detail: 'Accumulated context carried as compact state.',
    current: false,
  },
  {
    label: 'Efficient inference',
    detail: 'Per-step work held roughly bounded as sessions grow.',
    current: false,
  },
  {
    label: 'Deployment',
    detail: 'Serving, observability and operational reliability.',
    current: false,
  },
  {
    label: 'Global infrastructure',
    detail: 'Broader inference infrastructure, built from India.',
    current: false,
  },
] as const

function Node({ current }: { current: boolean }) {
  return current ? (
    <span
      aria-hidden="true"
      className="block h-3 w-3 bg-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.9)]"
    />
  ) : (
    <span
      aria-hidden="true"
      className="block h-3 w-3 border border-white/40 bg-navy-950"
    />
  )
}

/**
 * Section 9 — the scaling direction.
 *
 * A horizontal systems rail on wide viewports and a vertical one on mobile,
 * both reading left-to-right / top-to-bottom from what exists today toward what
 * is only a direction of travel.
 */
export function RoadAheadSection() {
  return (
    <SectionShell
      id="road-ahead"
      index="08"
      label="Direction of travel"
      title="From efficient inference to global AI infrastructure."
      lede="The path the research points toward. Only the first stage is current; every stage after it is an intention, not a delivered milestone."
      glow="right"
    >
      <div className="border border-white/10 bg-white/[0.015]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 px-5 py-3">
          <span className="font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
            Systems progression
          </span>
          <span className="flex items-center gap-5 font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2.5 w-2.5 bg-blue-500" />
              Current focus
            </span>
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 border border-white/40"
              />
              Direction of travel
            </span>
          </span>
        </div>

        {/* Desktop: horizontal rail */}
        <div className="hidden px-6 py-10 md:block">
          <ol className="relative grid grid-cols-5 gap-4">
            <div
              aria-hidden="true"
              className="absolute top-[36px] right-0 left-0 h-px bg-white/10"
            />
            {STAGES.map((stage, i) => (
              <li key={stage.label} className="flex flex-col">
                <span className="block h-4 font-mono text-[11px] tabular-nums text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="relative mt-3 flex h-4 items-center">
                  <Node current={stage.current} />
                </span>

                <h3
                  className={`mt-5 text-sm font-medium tracking-tight ${
                    stage.current ? 'text-white' : 'text-white/70'
                  }`}
                >
                  {stage.label}
                </h3>
                <p className="mt-2 max-w-[15rem] text-xs leading-5 text-slate-400 text-pretty">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile: vertical rail */}
        <div className="md:hidden">
          <ol className="ml-6 border-l border-white/10 py-2">
            {STAGES.map((stage, i) => (
              <li key={stage.label} className="relative py-4 pl-6">
                <span className="absolute top-5 -left-[6.5px]">
                  <Node current={stage.current} />
                </span>

                <span className="block font-mono text-[11px] tabular-nums text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  className={`mt-1 text-sm font-medium tracking-tight ${
                    stage.current ? 'text-white' : 'text-white/70'
                  }`}
                >
                  {stage.label}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-400 text-pretty">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-white/10 px-5 py-4">
          <p className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
            Stage 01 is current. Stages 02–05 are not yet delivered.
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
