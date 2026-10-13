import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'
import { hiddenStateSimulator } from '../../data/research'
import { models } from '../../data/models'

type Tone = 'active' | 'pending'

const rows: { name: string; detail: string; status: string; tone: Tone }[] = [
  {
    name: 'Persistent-state architecture concept',
    detail: 'How historical context can be represented and retained across inference steps.',
    status: 'Research stage',
    tone: 'active',
  },
  {
    name: hiddenStateSimulator.title,
    detail: hiddenStateSimulator.description,
    status: hiddenStateSimulator.phase,
    tone: 'active',
  },
  {
    name: 'Initial Qwen3-1.7B demonstration',
    detail: `Persistent-state inference with an existing open-weight model (${models[0].baseModel}).`,
    status: 'Research and validation',
    tone: 'active',
  },
  {
    name: 'Production-scale validation and benchmark development',
    detail: 'Controlled comparison against a conventional baseline under documented conditions.',
    status: 'Pending validation',
    tone: 'pending',
  },
]

/**
 * Section 04 — where the work actually stands.
 *
 * A single editorial status ledger, not a dashboard. Each line reads from the
 * repository's own data — the architecture concept, the Hidden State Simulator
 * proof of concept, the initial Qwen3-1.7B demonstration, and the still-pending
 * production validation — so nothing here is asserted that the codebase cannot
 * support. The simulator's disclaimer is carried through verbatim.
 */
export function ResearchStatusSection() {
  return (
    <TechSectionShell
      id="status"
      index="04"
      label="Current status"
      title="The work is ongoing. The evidence matters."
      tone="raised"
      titleClassName="text-[clamp(1.5rem,5.4vw,3.6rem)]! sm:text-[clamp(2rem,4.8vw,3.4rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      surface={RESEARCH_SURFACE}
    >
      <div className="border-t border-white/[0.06]">
        {rows.map((row) => (
          <div
            key={row.name}
            className="grid gap-3 border-b border-white/[0.06] py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
          >
            <div className="sm:col-span-7 lg:col-span-8">
              <h3 className="font-display text-lg leading-snug font-normal tracking-[-0.01em] text-[#F7F8FF] text-balance sm:text-xl">
                {row.name}
              </h3>
              <p className="mt-2 max-w-[560px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
                {row.detail}
              </p>
            </div>
            <div className="sm:col-span-5 sm:text-right lg:col-span-4">
              <span
                className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase ${
                  row.tone === 'active'
                    ? 'border-[#398BFF]/30 bg-[#398BFF]/10 text-[#9FB3FF]'
                    : 'border-[#242A40] bg-white/[0.02] text-[#6C7A99]'
                }`}
              >
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-[720px] text-sm leading-[1.7] text-[#6C7A99] text-pretty sm:text-[15px]">
        {hiddenStateSimulator.disclaimer}
      </p>
    </TechSectionShell>
  )
}
