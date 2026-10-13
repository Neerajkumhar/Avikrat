import { TechSectionShell } from '../technology/TechSectionShell'
import { COMPANY_SURFACE } from './companySurface'

const STAGES = [
  {
    id: 'challenge',
    title: 'The challenge',
    body: 'Long-context and long-running workloads raise difficult questions about memory use, context management, and the cost of inference.',
  },
  {
    id: 'question',
    title: 'The question',
    body: 'Must every step of inference continue to carry the same historical context, or can useful information be maintained in a more persistent representation?',
  },
  {
    id: 'direction',
    title: 'The research direction',
    body: 'AVIKRAT investigates persistent-state architectures and evaluates their behavior through simulation, implementation, and controlled experiments.',
  },
]

/**
 * 03 — Why AVIKRAT.
 *
 * The motivation as a single progression: a challenge, the question it raises,
 * and the direction taken in response. A connected rail on desktop, a stacked
 * timeline on mobile — one process, not three cards.
 */
export function WhyAvikratSection() {
  return (
    <TechSectionShell
      index="03"
      label="Why AVIKRAT"
      title="The problem is not only the model. It is how inference is managed."
      surface={COMPANY_SURFACE}
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute top-4 left-0 hidden h-px w-full bg-white/[0.1] lg:block"
        />
        <ol className="grid gap-y-12 lg:grid-cols-3 lg:gap-x-10">
          {STAGES.map((stage, i) => (
            <li key={stage.id} className="relative">
              {i < STAGES.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-10 left-4 bottom-[-3rem] w-px bg-white/[0.1] lg:hidden"
                />
              ) : null}
              <div className="flex items-center gap-4">
                <span
                  className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border font-mono text-[11px] tracking-[0.1em]"
                  style={{
                    borderColor: `${COMPANY_SURFACE.accent}66`,
                    color: COMPANY_SURFACE.accent,
                    backgroundColor: COMPANY_SURFACE.base,
                  }}
                >
                  {`0${i + 1}`}
                </span>
                <span aria-hidden="true" className="hidden h-px flex-1 bg-white/[0.1] lg:block" />
              </div>

              <h3 className="mt-6 font-display text-[clamp(1.25rem,2.4vw,1.55rem)] tracking-[-0.01em] text-[#F7F8FF]">
                {stage.title}
              </h3>
              <p className="mt-3 max-w-[420px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
                {stage.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </TechSectionShell>
  )
}
