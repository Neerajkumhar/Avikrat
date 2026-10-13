import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'

type Tone = 'established' | 'active' | 'pending'

const STAGES: {
  index: string
  title: string
  body: string
  status: string
  tone: Tone
}[] = [
  {
    index: '01',
    title: 'Hypothesis',
    body: 'Define the architectural question and expected behavior.',
    status: 'Concept defined',
    tone: 'established',
  },
  {
    index: '02',
    title: 'Implementation',
    body: 'Build and refine the persistent-state approach and simulator.',
    status: 'In development',
    tone: 'active',
  },
  {
    index: '03',
    title: 'Controlled Evaluation',
    body: 'Compare against a conventional baseline under documented conditions.',
    status: 'Under evaluation',
    tone: 'active',
  },
  {
    index: '04',
    title: 'Validation',
    body: 'Evaluate memory, latency, throughput, inference cost, and output quality.',
    status: 'Pending validation',
    tone: 'pending',
  },
  {
    index: '05',
    title: 'Reporting',
    body: 'Document results, limitations, and reproducibility details.',
    status: 'Pending',
    tone: 'pending',
  },
]

const TONE: Record<Tone, { label: string; node: string; text: string }> = {
  established: {
    label: 'border-[#398BFF]/30 bg-[#398BFF]/10 text-[#9FB3FF]',
    node: 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_14px_rgba(57,143,255,0.7)]',
    text: 'text-[#F7F8FF]',
  },
  active: {
    label: 'border-[#398BFF]/30 bg-[#398BFF]/10 text-[#9FB3FF]',
    node: 'border-[#398BFF] bg-[#0D1020] shadow-[0_0_12px_rgba(57,143,255,0.45)]',
    text: 'text-[#E8EBFF]',
  },
  pending: {
    label: 'border-[#242A40] bg-white/[0.02] text-[#6C7A99]',
    node: 'border-[#2A3350] bg-[#0A0E1C]',
    text: 'text-[#9AA5BC]',
  },
}

/**
 * Section 03 — the experimental process, as a progression rather than a
 * checklist.
 *
 * Five stages, drawn as a single connected timeline. Each stage carries a
 * status that reflects the repository today: the hypothesis is defined, the
 * implementation and controlled evaluation are in progress, and validation and
 * reporting are pending. Nothing is presented as a completed milestone unless
 * the codebase supports it.
 */
export function ExperimentalProcessSection() {
  return (
    <TechSectionShell
      id="process"
      index="03"
      label="Experimental process"
      title="From hypothesis to evidence."
      titleClassName="text-[clamp(1.6rem,5.6vw,3.7rem)]! sm:text-[clamp(2.2rem,5vw,3.5rem)]! lg:text-[clamp(44px,3.8vw,56px)]!"
      surface={RESEARCH_SURFACE}
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-[#398BFF66] via-[#398BFF33] to-transparent"
        />

        <ol className="space-y-10 sm:space-y-12">
          {STAGES.map((stage) => {
            const tone = TONE[stage.tone]
            return (
              <li key={stage.index} className="relative pl-9 sm:pl-14">
                <span
                  aria-hidden="true"
                  className={`absolute top-[6px] left-0 h-[11px] w-[11px] rotate-45 rounded-[1px] border ${tone.node}`}
                />
                <div className="grid gap-3 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-5">
                    <p className="font-mono text-[10px] tracking-[0.22em] text-[#5D6784] uppercase">
                      {stage.index}
                    </p>
                    <h3
                      className={`mt-2 font-display text-xl leading-[1.15] font-normal tracking-[-0.01em] text-balance sm:text-[22px] lg:text-[26px] ${tone.text}`}
                    >
                      {stage.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="max-w-[520px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
                      {stage.body}
                    </p>
                    <span
                      className={`mt-4 inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase ${tone.label}`}
                    >
                      {stage.status}
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <p className="mt-12 max-w-[720px] font-mono text-[9px] leading-[1.9] tracking-[0.16em] text-[#5D6784] uppercase sm:text-[10px]">
        Status reflects AVIKRAT's current stage — not a claim that later stages
        are complete.
      </p>
    </TechSectionShell>
  )
}
