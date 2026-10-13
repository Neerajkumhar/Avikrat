import { Link } from 'react-router-dom'
import { TechSectionShell } from '../technology/TechSectionShell'
import { RESOURCES_SURFACE } from './resourcesSurface'
import { hiddenStateSimulator } from '../../data/research'
import type { DataStatus } from '../../types'

interface StatusRow {
  title: string
  description: string
  status: DataStatus
  to: string
}

/**
 * Current work, in the site's own honest terms. Two entries are real project
 * facts (the simulator is a proof of concept; the Qwen3 demonstration is not
 * measured yet); the other two state the standing conditions — nothing is
 * published before verification, and production-scale claims remain research.
 */
const ROWS: StatusRow[] = [
  {
    title: hiddenStateSimulator.title,
    description: hiddenStateSimulator.description,
    status: hiddenStateSimulator.status,
    to: '/research#demonstration',
  },
  {
    title: 'Qwen3-1.7B × AVIKRAT',
    description:
      'The first demonstration deployment, applying the architecture to an open-weight base model. Performance figures remain pending verification.',
    status: 'pending',
    to: '/models/qwen3-1.7b',
  },
  {
    title: 'Benchmark validation',
    description:
      'The benchmark suite and its comparisons are being constructed. No measurement is published until it is verified.',
    status: 'pending',
    to: '/benchmarks#research-status',
  },
  {
    title: 'Production-scale validation',
    description:
      'Research remains focused on validated results before any production-scale claim is made.',
    status: 'research',
    to: '/research#status',
  },
]

const STATUS_TAG: Record<DataStatus, { label: string; className: string }> = {
  available: {
    label: 'Available',
    className: 'border-[#398BFF]/40 bg-[#398BFF]/10 text-[#9FB3FF]',
  },
  pending: {
    label: 'Pending',
    className: 'border-[#242A40] bg-white/[0.02] text-[#6C7A99]',
  },
  research: {
    label: 'Research stage',
    className: 'border-[#8657FF]/40 bg-[#8657FF]/10 text-[#C3ACFF]',
  },
}

/**
 * 04 — Current research status.
 *
 * A status board rather than a changelog: there are no dated updates to report,
 * so the section lists what is actually in flight and how each item is tagged.
 * Status is never carried by colour alone — every row ships its text label.
 */
export function ResearchStatusPanelSection() {
  return (
    <TechSectionShell
      id="research-status"
      index="04"
      label="Current research status"
      title="What is in flight now."
      lede="Rather than a dated changelog, the honest picture is a status board: what is a prototype, what is pending measurement, and what remains research."
      surface={RESOURCES_SURFACE}
    >
      <ul className="grid gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] lg:grid-cols-2">
        {ROWS.map((row) => {
          const tag = STATUS_TAG[row.status]
          return (
            <li key={row.title} className="bg-[#0A0E1C]">
              <Link
                to={row.to}
                className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors duration-200 hover:bg-[#0D1020] focus-visible:bg-[#0D1020] sm:p-8"
              >
                <div>
                  <span
                    className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase ${tag.className}`}
                  >
                    {tag.label}
                  </span>
                  <h3 className="mt-4 font-display text-xl leading-snug font-normal tracking-[-0.01em] text-[#F7F8FF] text-balance transition-colors duration-200 group-hover:text-[#9FB3FF]">
                    {row.title}
                  </h3>
                  <p className="mt-3 max-w-[460px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                    {row.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase transition-colors duration-200 group-hover:text-[#9FB3FF]"
                >
                  Where this lives
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    fill="none"
                  >
                    <path
                      d="M2 8h11M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </TechSectionShell>
  )
}
