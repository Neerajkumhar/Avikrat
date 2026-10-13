import { TechSectionShell } from '../technology/TechSectionShell'
import { CONTACT_SURFACE } from './contactSurface'

const POINTS = [
  {
    id: 'workload',
    index: 'A',
    title: 'The workload',
    body: 'What the system is doing over time — the shape and duration of the work, and where context accumulates as it runs.',
  },
  {
    id: 'constraint',
    index: 'B',
    title: 'The constraint',
    body: 'The limit you are working against — memory, latency, cost, or the scale at which the system has to run.',
  },
  {
    id: 'question',
    index: 'C',
    title: 'The question',
    body: 'What you are trying to decide, understand, or build. A precise question is the most useful part of a message.',
  },
]

/**
 * "Before you reach out" — lowers the cost of writing in by naming the three
 * things that make a message useful. Informational only: no promise of a
 * response channel or timeline that does not exist.
 */
export function BeforeYouReachOutSection() {
  return (
    <TechSectionShell
      index="02"
      label="Before you reach out"
      title="A little context goes a long way."
      lede="A short, specific message is easier to act on than a long, general one. Three things make the difference."
      surface={CONTACT_SURFACE}
    >
      <div className="grid gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.06] sm:grid-cols-3">
        {POINTS.map((point) => (
          <article key={point.id} className="bg-[#070914] p-7 sm:p-8">
            <span
              aria-hidden="true"
              className="font-mono text-[11px] tracking-[0.2em] text-[#398BFF]"
            >
              {point.index}
            </span>
            <h3 className="mt-5 font-display text-xl tracking-[-0.01em] text-[#F7F8FF]">
              {point.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">{point.body}</p>
          </article>
        ))}
      </div>

      <p className="mt-8 max-w-[620px] text-sm leading-[1.7] text-[#6C7A99] text-pretty">
        You do not need a formal brief. A clear description of the workload, the
        constraint, and the question is enough to begin.
      </p>
    </TechSectionShell>
  )
}
