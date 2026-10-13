import { Fragment } from 'react'
import { TechSectionShell } from '../technology/TechSectionShell'
import { SOLUTIONS_SURFACE, FLOW_PULSE } from './solutionsSurface'

const DIMENSIONS = [
  {
    label: 'Memory',
    body: 'How much state must be retained and carried as a workload continues.',
  },
  {
    label: 'Efficiency',
    body: 'How much repeated computation occurs on each step.',
  },
  {
    label: 'Fidelity',
    body: 'Whether useful information survives the round trip.',
  },
]

const CONVENTIONAL = ['Historical Context + Recent Context', 'Inference', 'Next Token']
const AVIKRAT = [
  'Long Context',
  'Process into Persistent State',
  'Persistent State + Recent Window',
  'Next Token',
]

/**
 * Section 02 — the single recurring question.
 *
 * Two lanes state the structural difference side by side: a conventional path
 * that supplies full context to every inference step, and the AVIKRAT direction
 * that processes long context once and carries a compact state. The three
 * dimensions below name what any honest evaluation would have to measure. A
 * note makes explicit that this is a conceptual diagram, not evidence.
 */
export function WorkloadComparisonSection() {
  return (
    <TechSectionShell
      id="the-question"
      index="02"
      label="The core comparison"
      title={
        <>
          The workload changes.{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            The question stays.
          </span>
        </>
      }
      lede="Whatever the application area, the same structural question recurs: how much work happens per step, and where does the information a system relies on actually live?"
      tone="raised"
      surface={SOLUTIONS_SURFACE}
    >
      <div className="space-y-5">
        <Lane
          label="Conventional inference"
          tone="conventional"
          chips={CONVENTIONAL}
          caption="Historical and recent context are provided together, the model runs inference, and the next token is produced."
        />
        <Lane
          label="AVIKRAT direction"
          tone="avikrat"
          chips={AVIKRAT}
          caption="Long context is processed once into a persistent state. That state, together with a recent local window, is provided to inference to produce the next token."
        />
      </div>

      <p className="mt-6 max-w-[720px] text-sm leading-[1.7] text-[#8C95AE] text-pretty">
        The diagram communicates a conceptual architecture. It is not proof of
        measured performance gains.
      </p>

      <div className="mt-12 grid gap-8 border-t border-white/[0.06] pt-10 sm:grid-cols-3 sm:gap-10">
        {DIMENSIONS.map((dim) => (
          <div key={dim.label}>
            <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
              {dim.label}
            </p>
            <p className="mt-3 max-w-[360px] text-sm leading-[1.7] text-[#C4CBE0] text-pretty">
              {dim.body}
            </p>
          </div>
        ))}
      </div>
    </TechSectionShell>
  )
}

function Lane({
  label,
  caption,
  chips,
  tone,
}: {
  label: string
  caption: string
  chips: string[]
  tone: 'conventional' | 'avikrat'
}) {
  const isAvikrat = tone === 'avikrat'
  return (
    <div
      className={`rounded-sm border p-5 sm:p-6 ${
        isAvikrat ? 'border-[#398BFF4D] bg-[#398BFF0A]' : 'border-white/[0.08] bg-[#0A0C1A]'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-[5px] w-[5px]"
          style={{
            backgroundColor: isAvikrat ? SOLUTIONS_SURFACE.accent : '#404A63',
          }}
        />
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">{label}</p>
      </div>

      <div className="mt-5 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-2">
        {chips.map((chip, i) => (
          <Fragment key={chip}>
            <div
              className={`rounded-sm border px-3 py-2.5 text-center md:text-left ${
                isAvikrat
                  ? 'border-[#398BFF66] bg-[#398BFF12]'
                  : 'border-[#242A40] bg-[#0D1020]'
              }`}
            >
              <span
                className={`font-mono text-[9px] tracking-wider uppercase ${
                  isAvikrat ? 'text-[#CFD6FF]' : 'text-[#8C95AE]'
                }`}
              >
                {chip}
              </span>
            </div>
            {i < chips.length - 1 ? <LaneArrow muted={!isAvikrat} /> : null}
          </Fragment>
        ))}
      </div>

      <p className="mt-5 max-w-[720px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
        {caption}
      </p>
    </div>
  )
}

function LaneArrow({ muted }: { muted: boolean }) {
  const color = muted ? '#404A63' : '#398BFF80'
  return (
    <div aria-hidden="true" className="flex justify-center md:justify-start">
      <span className="flex flex-col items-center gap-1 md:flex-row md:gap-2">
        <span
          className={`h-4 w-px md:h-px md:w-6 ${muted ? '' : FLOW_PULSE}`}
          style={{ backgroundColor: muted ? '#404A63' : '#398BFF4D' }}
        />
        <svg
          viewBox="0 0 10 10"
          fill="currentColor"
          style={{ color }}
          className="h-2 w-2 rotate-90 md:rotate-0"
        >
          <path d="M0 0 L10 5 L0 10 Z" />
        </svg>
      </span>
    </div>
  )
}
