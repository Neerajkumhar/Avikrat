import { Fragment, type ReactNode } from 'react'
import { TechSectionShell } from '../technology/TechSectionShell'
import { SOLUTIONS_SURFACE, FLOW_PULSE } from './solutionsSurface'

interface Area {
  code: string
  title: string
  description: string
  value: string[]
  diagram: ReactNode
}

const AREAS: Area[] = [
  {
    code: 'A',
    title: 'Long-running AI agents',
    description:
      'Agents that operate across many consecutive steps can accumulate context, intermediate results, and state that conventional inference re-processes as the session grows. The research direction explores whether a compact persistent state can be carried between steps — combined with a local window of recent context — instead of revisiting the full history on every step.',
    value: [
      'Reduced need to re-process the full history at each step',
      'A stable state representation carried across a long sequence of actions',
    ],
    diagram: <AgentsDiagram />,
  },
  {
    code: 'B',
    title: 'Long-context applications',
    description:
      'Retrieval-augmented, document-scale, and knowledge-grounded applications often hold large amounts of historical context. The research direction explores processing that context once — into a compact persistent state — and relying on a recent local window for immediate reasoning, rather than re-reading the full context each turn.',
    value: [
      'Context processed once rather than revisited per turn',
      'A bounded way to carry document-scale context forward',
    ],
    diagram: <LongContextDiagram />,
  },
  {
    code: 'C',
    title: 'Memory-constrained inference',
    description:
      'Environments with limited memory — edge, on-premises, or cost-sensitive deployments — place a hard ceiling on how much context can be held at once. The research direction explores a bounded state representation designed as a hardware-neutral pipeline, so the work of carrying context forward is constrained rather than growing without limit.',
    value: [
      'A context representation designed to stay bounded as history grows',
      'A hardware-neutral approach, independent of a specific accelerator',
    ],
    diagram: <MemoryDiagram />,
  },
  {
    code: 'D',
    title: 'Continuous AI systems',
    description:
      'Always-on systems receive a stream of information over time and must produce a succession of outputs. The research direction explores a persistent state that carries information between successive steps, with a recent local window handling immediate input, so continuity does not require holding every prior step in full.',
    value: [
      'Continuity carried between time steps',
      'Immediate input handled by a bounded recent window',
    ],
    diagram: <ContinuousDiagram />,
  },
]

/**
 * Section 01 — the four workload areas.
 *
 * Each area is an alternating editorial row: prose on one side, a bespoke
 * instrument on the other. The instruments are deliberately different from one
 * another (a step sequence, a process-once funnel, a bounded-memory bar, a
 * timeline) so the section reads as four distinct ideas rather than a repeated
 * card grid. Everything is framed as investigation, not as measured benefit.
 */
export function WorkloadAreasSection() {
  return (
    <TechSectionShell
      id="application-areas"
      index="01"
      label="Research application areas"
      title={
        <>
          Built around the{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            shape of the workload.
          </span>
        </>
      }
      lede="These are areas where a workload's characteristics — long-running state, large context, constrained memory, or continuous operation — make the question of efficient inference relevant. They are areas of investigation, not claims about performance or compatibility."
      surface={SOLUTIONS_SURFACE}
    >
      <div className="space-y-16 sm:space-y-20 lg:space-y-24">
        {AREAS.map((area, i) => (
          <AreaRow key={area.code} area={area} flip={i % 2 === 1} />
        ))}
      </div>
    </TechSectionShell>
  )
}

function AreaRow({ area, flip }: { area: Area; flip: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#242A40] font-mono text-[10px] text-[#9FB3FF]"
          >
            {area.code}
          </span>
          <span className="h-px flex-1 bg-white/[0.08]" />
        </div>

        <h3 className="mt-5 font-display text-[clamp(1.4rem,4vw,1.9rem)] leading-[1.1] tracking-[-0.02em] text-[#F7F8FF]">
          {area.title}
        </h3>

        <p className="mt-4 max-w-[520px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
          {area.description}
        </p>

        <p className="mt-7 font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          Potential value
        </p>
        <ul className="mt-3 space-y-2.5">
          {area.value.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-[1.6] text-[#C4CBE0]">
              <span
                aria-hidden="true"
                className="mt-[7px] h-[5px] w-[5px] shrink-0"
                style={{ backgroundColor: SOLUTIONS_SURFACE.accent }}
              />
              <span className="text-pretty">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>{area.diagram}</div>
    </div>
  )
}

function InstrumentFrame({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="rounded-sm border border-white/[0.08] bg-[#0D1020] p-5 sm:p-7">
      <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
        {caption}
      </p>
      <div className="mt-6">{children}</div>
    </div>
  )
}

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-1 md:flex-row md:gap-2">
      <span className={`h-5 w-px bg-[#398BFF4D] md:h-px md:w-6 ${FLOW_PULSE}`} />
      <svg
        viewBox="0 0 10 10"
        fill="currentColor"
        className="h-2 w-2 rotate-90 text-[#398BFF80] md:rotate-0"
      >
        <path d="M0 0 L10 5 L0 10 Z" />
      </svg>
    </div>
  )
}

function AgentsDiagram() {
  const steps = ['ACTION 1', 'ACTION 2', 'ACTION 3', 'ACTION 4']
  return (
    <InstrumentFrame caption="Sequential actions · state carried across steps">
      <div className="flex items-center">
        {steps.map((step, i) => (
          <Fragment key={step}>
            <div className="flex-1 rounded-sm border border-[#398BFF59] bg-[#398BFF0F] px-1 py-3 text-center">
              <span className="font-mono text-[8px] tracking-wider text-[#9FB3FF] sm:text-[9px]">
                {step}
              </span>
            </div>
            {i < steps.length - 1 ? <FlowArrow /> : null}
          </Fragment>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <span className="font-mono text-[8px] tracking-[0.2em] text-[#6C7A99] uppercase">
          State
        </span>
        <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-[#398BFF] to-[#8657FF] opacity-80" />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="rounded-sm border border-dashed border-[#398BFF59] bg-[#398BFF12] px-2.5 py-1 font-mono text-[8px] tracking-wider text-[#9FB3FF] uppercase">
          Local window
        </span>
        <span className="font-mono text-[8px] tracking-wider text-[#6C7A99] uppercase">
          feeds each step
        </span>
      </div>
    </InstrumentFrame>
  )
}

function LongContextDiagram() {
  const widths = ['w-full', 'w-11/12', 'w-full', 'w-10/12', 'w-full', 'w-9/12', 'w-full', 'w-11/12']
  return (
    <InstrumentFrame caption="Large context · processed once">
      <div className="flex flex-col items-stretch gap-5 md:flex-row md:items-center md:gap-4">
        <div className="flex-1">
          <div className="space-y-1.5">
            {widths.map((w, i) => (
              <span key={i} className={`block h-px ${w} bg-[#398BFF33]`} />
            ))}
          </div>
          <p className="mt-4 font-mono text-[8px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Historical context
          </p>
        </div>

        <FlowArrow />

        <div className="rounded-sm border border-[#398BFF66] bg-[#398BFF14] px-3 py-5 text-center">
          <span className="font-mono text-[9px] tracking-wider text-[#9FB3FF] uppercase">
            Process once
          </span>
        </div>

        <FlowArrow />

        <div className="flex flex-1 flex-col gap-2">
          <div className="rounded-sm border border-[#398BFF80] bg-[#0D1020] px-3 py-2.5 text-center">
            <span className="font-mono text-[9px] tracking-wider text-[#CFD6FF] uppercase">
              Persistent state
            </span>
          </div>
          <div className="rounded-sm border border-dashed border-[#398BFF59] bg-[#398BFF12] px-3 py-2.5 text-center">
            <span className="font-mono text-[9px] tracking-wider text-[#9FB3FF] uppercase">
              Recent window
            </span>
          </div>
        </div>
      </div>
    </InstrumentFrame>
  )
}

function MemoryDiagram() {
  return (
    <InstrumentFrame caption="Context held in bounded form">
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[8px] tracking-[0.18em] text-[#6C7A99] uppercase sm:text-[9px]">
              Active context · conventional
            </span>
            <span className="font-mono text-[8px] tracking-[0.18em] text-[#6C7A99] uppercase">
              grows
            </span>
          </div>
          <span className="mt-2 block h-2.5 w-full rounded-full bg-[#398BFF1F]" />
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[8px] tracking-[0.18em] text-[#9FB3FF] uppercase sm:text-[9px]">
              Persistent state · research
            </span>
            <span className="font-mono text-[8px] tracking-[0.18em] text-[#9FB3FF] uppercase">
              bounded
            </span>
          </div>
          <span className="mt-2 block h-2.5 w-1/3 rounded-full bg-gradient-to-r from-[#398BFF] to-[#8657FF]" />
        </div>
      </div>

      <p className="mt-7 font-mono text-[8px] tracking-[0.2em] text-[#6C7A99] uppercase">
        Hardware-neutral pipeline
      </p>
    </InstrumentFrame>
  )
}

function ContinuousDiagram() {
  return (
    <InstrumentFrame caption="Continuous input · state carried between steps">
      <div className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((n) => (
          <div
            key={n}
            className="rounded-sm border border-[#398BFF59] bg-[#398BFF0F] px-1 py-2.5 text-center"
          >
            <span className="font-mono text-[8px] tracking-wider text-[#9FB3FF] uppercase">
              Output
            </span>
          </div>
        ))}
      </div>

      <div className="relative mt-5 h-px w-full bg-[#242A40]">
        {[0, 1, 2, 3].map((n) => (
          <span
            key={n}
            className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-[#398BFF80]"
            style={{ left: `${(n / 3) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-4 font-mono text-[8px] tracking-wider text-[#6C7A99]">
        <span>t0</span>
        <span>t1</span>
        <span>t2</span>
        <span className="text-right">t3</span>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <span className="font-mono text-[8px] tracking-[0.2em] text-[#6C7A99] uppercase">
          State
        </span>
        <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-[#398BFF] to-[#8657FF] opacity-80" />
      </div>
    </InstrumentFrame>
  )
}
