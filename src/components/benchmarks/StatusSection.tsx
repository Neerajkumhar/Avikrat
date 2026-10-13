import { TechSectionShell } from '../technology/TechSectionShell'
import { BM_SURFACE } from './benchmarksSurface'

type MilestoneStatus = 'defined' | 'developing' | 'pending' | 'planned'

const MILESTONES: { title: string; body: string; status: MilestoneStatus }[] = [
  {
    title: 'Evaluation dimensions defined',
    body: 'The six-dimension framework that governs all measurements.',
    status: 'defined',
  },
  {
    title: 'Experiments & measurement infrastructure',
    body: 'Bench infrastructure and a research prototype in development.',
    status: 'developing',
  },
  {
    title: 'Results pending validation',
    body: 'Measurements under review, not yet validated or published.',
    status: 'pending',
  },
  {
    title: 'Publication of verified measurements',
    body: 'Verified numbers released for both configurations.',
    status: 'planned',
  },
]

function StatusTag({ status }: { status: MilestoneStatus }) {
  const config: Record<MilestoneStatus, { label: string; cls: string; dot: string }> = {
    defined: {
      label: 'Defined',
      cls: 'border-[#398BFF]/40 bg-[#398BFF]/[0.06] text-[#9FB3FF]',
      dot: 'bg-[#398BFF] shadow-[0_0_8px_rgba(57,143,255,0.7)]',
    },
    developing: {
      label: 'In development',
      cls: 'border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] text-[#C9B368]',
      dot: 'bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]',
    },
    pending: {
      label: 'Pending',
      cls: 'border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] text-[#C9B368]',
      dot: 'bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]',
    },
    planned: {
      label: 'Planned',
      cls: 'border-[#2A3350] bg-white/[0.02] text-[#8E9AB2]',
      dot: 'bg-[#5D6784]',
    },
  }
  const c = config[status]

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-[1px] border px-2.5 py-1 ${c.cls}`}
    >
      <span aria-hidden="true" className={`h-[5px] w-[5px] rounded-[1px] ${c.dot}`} />
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">{c.label}</span>
    </span>
  )
}

/**
 * Section 04 — milestones at a glance, kept deliberately minimal.
 *
 * A simple ledger, not an alert card: rows with a hairline between them, a
 * status tag on the right. Only the framework definition is marked complete;
 * nothing about dates, results, or publication is implied.
 */
export function StatusSection() {
  return (
    <TechSectionShell
      id="research-status"
      index="04"
      label="Research status"
      tone="raised"
      title="Evidence is still being built."
      lede="AVIKRAT's production-scale validation and benchmarks are in development. This page claims no experiment dates, no results, and no publications."
      titleClassName="lg:text-[clamp(40px,3.8vw,58px)]"
      surface={BM_SURFACE}
    >
      <ul className="max-w-[880px]">
        {MILESTONES.map((m) => (
          <li
            key={m.title}
            className="flex items-start justify-between gap-6 border-t border-white/[0.06] py-5 first:border-t-0 first:pt-0"
          >
            <div className="min-w-0">
              <h3 className="text-[15px] leading-snug font-medium text-[#F7F8FF]">
                {m.title}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.6] text-[#A1A9BF]">{m.body}</p>
            </div>
            <StatusTag status={m.status} />
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-[560px] font-mono text-[9px] leading-[1.7] tracking-[0.12em] text-[#5D6784] uppercase">
        Status key — defined · in development · pending · planned.
        <br />
        Only the evaluation framework is marked complete.
      </p>
    </TechSectionShell>
  )
}