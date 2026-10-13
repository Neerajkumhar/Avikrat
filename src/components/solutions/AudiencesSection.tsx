import { Link } from 'react-router-dom'
import { TechSectionShell } from '../technology/TechSectionShell'
import { SOLUTIONS_SURFACE } from './solutionsSurface'

const AUDIENCES = [
  {
    title: 'AI infrastructure teams',
    challenge:
      'Teams evaluating memory use, inference economics, and deployment constraints when running models in production.',
    question:
      'Could a persistent-state architecture meaningfully change the resource profile of long-running inference?',
    linkLabel: 'Review the evaluation framework',
    to: '/benchmarks',
  },
  {
    title: 'Developers of long-running AI systems',
    challenge:
      'Builders of agents and applications that operate across extended sessions, accumulated context, and continuous interaction.',
    question: 'Can state be carried forward without reprocessing everything that came before?',
    linkLabel: 'See the model demonstration',
    to: '/models/qwen3-1.7b',
  },
  {
    title: 'AI systems researchers',
    challenge:
      'Researchers working on state representation, context management, inference efficiency, and the trade-off between efficiency and output quality.',
    question:
      'How should information be compressed, retained, and reused across steps — and what is lost when it is?',
    linkLabel: 'Read the research direction',
    to: '/research',
  },
]

/**
 * Section 03 — who the research is relevant to.
 *
 * Deliberately restrained: three columns, each naming one technical challenge
 * and one open question, with a single relevant link. No personas, no
 * testimonials, no claims of fit — the value is framed as a question the work
 * could help investigate.
 */
export function AudiencesSection() {
  return (
    <TechSectionShell
      id="who-it-is-for"
      index="03"
      label="Who it's for"
      title={
        <>
          Start with the workload,{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            not the claim.
          </span>
        </>
      }
      lede="The research direction is most relevant to teams that operate long-running inference. For each audience, one specific technical question matters more than any general promise."
      surface={SOLUTIONS_SURFACE}
    >
      <div className="grid gap-12 lg:grid-cols-3 lg:gap-12">
        {AUDIENCES.map((audience, i) => (
          <div key={audience.title} className="border-t border-white/[0.08] pt-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#6C7A99]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <h3 className="mt-5 font-display text-[clamp(1.25rem,3.4vw,1.6rem)] leading-[1.15] tracking-[-0.02em] text-[#F7F8FF]">
              {audience.title}
            </h3>

            <p className="mt-6 font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
              The technical challenge
            </p>
            <p className="mt-2.5 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
              {audience.challenge}
            </p>

            <div
              className="mt-6 border-l-2 pl-4"
              style={{ borderColor: SOLUTIONS_SURFACE.accent }}
            >
              <p className="font-mono text-[9px] tracking-[0.25em] text-[#9FB3FF] uppercase">
                The question
              </p>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#C4CBE0] text-pretty">
                {audience.question}
              </p>
            </div>

            <Link
              to={audience.to}
              className="group mt-7 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#9FB3FF] uppercase transition-colors hover:text-[#F7F8FF]"
            >
              {audience.linkLabel}
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        ))}
      </div>
    </TechSectionShell>
  )
}
