import { Link } from 'react-router-dom'
import { SectionShell } from './SectionShell'
import { researchTopics } from '../../data/research'

/** Detail text is pulled from the single copy source in data/research. */
const topic = (id: string) =>
  researchTopics.find((t) => t.id === id)?.description ?? ''

type Status = 'In development' | 'Active research' | 'Under evaluation' | 'Pending validation'

const ENTRIES: {
  index: string
  title: string
  detail: string
  status: Status
}[] = [
  {
    index: '01',
    title: 'Persistent-state architecture',
    detail: topic('persistent-hidden-state'),
    status: 'In development',
  },
  {
    index: '02',
    title: 'Long-context inference',
    detail: topic('long-context-inference'),
    status: 'Active research',
  },
  {
    index: '03',
    title: 'Memory consumption',
    detail: topic('memory-efficient-ai'),
    status: 'Under evaluation',
  },
  {
    index: '04',
    title: 'Time-to-first-token and token throughput',
    detail: topic('efficient-decoding'),
    status: 'Under evaluation',
  },
  {
    index: '05',
    title: 'Inference cost evaluation',
    detail:
      'A cost model for sustained inference, defined so conventional and AVIKRAT results can be compared on a common basis. No figures are published until the method and its inputs are fixed.',
    status: 'Pending validation',
  },
  {
    index: '06',
    title: 'Production-scale validation',
    detail:
      'The end-to-end validation required before any claim of production readiness. Deferred until the underlying architecture and measurement methodology are settled.',
    status: 'Pending validation',
  },
]

/** A status is a marker plus a label. Filled blue reads as active; outlines read as not yet. */
const STATUS_STYLE: Record<Status, { dot: string; label: string }> = {
  'In development': {
    dot: 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.85)]',
    label: 'text-blue-300',
  },
  'Active research': { dot: 'bg-blue-400', label: 'text-blue-300' },
  'Under evaluation': {
    dot: 'border border-blue-400/70',
    label: 'text-slate-300',
  },
  'Pending validation': {
    dot: 'border border-white/40',
    label: 'text-white/50',
  },
}

/**
 * Section 8 — Research before claims.
 *
 * A research index built on native `<details>`, so expansion works for keyboard,
 * touch and screen readers without a line of JavaScript, and hover is never the
 * only way to reach the detail. Statuses are accurate to project stage and are
 * deliberately not all "done".
 */
export function ResearchSection() {
  return (
    <SectionShell
      id="research"
      index="07"
      label="Research"
      title="Research before claims."
      lede="The systems, algorithms and evaluation methodology required to validate persistent-state inference — shown with their real stage, not a marketing one."
      tone="raised"
      glow="left"
    >
      <div className="border-t border-white/10">
        <ul>
          {ENTRIES.map((entry) => {
            const style = STATUS_STYLE[entry.status]
            return (
              <li key={entry.index}>
                <details className="group border-b border-white/10">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-5 transition-colors duration-150 hover:bg-white/[0.02] [&::-webkit-details-marker]:hidden">
                    <span className="font-mono text-[11px] tabular-nums text-white/35">
                      {entry.index}
                    </span>

                    <span className="min-w-0 flex-1 font-display text-sm font-normal leading-[1.1] tracking-[-0.01em] text-white transition-colors duration-150 group-hover:text-blue-200 sm:text-base lg:text-lg">
                      {entry.title}
                    </span>

                    <span className="hidden items-center gap-2 sm:flex">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${style.dot}`}
                      />
                      <span
                        className={`font-mono text-[10px] tracking-[0.18em] uppercase ${style.label}`}
                      >
                        {entry.status}
                      </span>
                    </span>

                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-2 w-4 shrink-0 text-white/40 transition-transform duration-200 group-hover:text-blue-400 group-open:rotate-90"
                    >
                      <path d="M0 4 H12" />
                      <path d="M9 1 L14 4 L9 7" />
                    </svg>
                  </summary>

                  <div className="pb-6 sm:pl-8">
                    <div className="border-l border-blue-500/40 pl-4">
                      <p className="max-w-2xl text-sm leading-6 text-slate-400 text-pretty">
                        {entry.detail}
                      </p>
                      <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase sm:hidden">
                        Status — {entry.status}
                      </p>
                    </div>
                  </div>
                </details>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-8">
        <Link
          to="/research"
          className="group inline-flex items-center gap-2 border-b border-white/25 pb-1 font-mono text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors duration-150 hover:border-blue-400 hover:text-blue-300"
        >
          Explore research
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </SectionShell>
  )
}
