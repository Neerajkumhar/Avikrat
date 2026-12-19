import { Link } from 'react-router-dom'
import { Section } from '../layout/Section'
import { researchTopics } from '../../data/research'

const topic = (id: string) =>
  researchTopics.find((t) => t.id === id)?.description ?? ''

type Status = 'In development' | 'Active research' | 'Under evaluation' | 'Pending validation'

const ENTRIES: {
  index: string
  title: string
  detail: string
  status: Status
}[] = [
  { index: '01', title: 'Persistent-state architecture', detail: topic('persistent-hidden-state'), status: 'In development' },
  { index: '02', title: 'Long-context inference', detail: topic('long-context-inference'), status: 'Active research' },
  { index: '03', title: 'Memory consumption', detail: topic('memory-efficient-ai'), status: 'Under evaluation' },
  { index: '04', title: 'Time-to-first-token and token throughput', detail: topic('efficient-decoding'), status: 'Under evaluation' },
  {
    index: '05',
    title: 'Inference cost evaluation',
    detail: 'A cost model for sustained inference, defined so conventional and AVIKRAT results can be compared on a common basis. No figures are published until the method and its inputs are fixed.',
    status: 'Pending validation',
  },
  {
    index: '06',
    title: 'Production-scale validation',
    detail: 'The end-to-end validation required before any claim of production readiness. Deferred until the underlying architecture and measurement methodology are settled.',
    status: 'Pending validation',
  },
]

const STATUS_STYLE: Record<Status, { dot: string; label: string }> = {
  'In development': { dot: 'bg-accent', label: 'text-accent' },
  'Active research': { dot: 'bg-accent', label: 'text-accent' },
  'Under evaluation': { dot: 'border border-accent/50', label: 'text-text-secondary' },
  'Pending validation': { dot: 'border border-text-muted', label: 'text-text-muted' },
}

export function ResearchSection() {
  return (
    <Section tone="sunken" id="research" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            07 — Research
          </p>
        </div>
        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          Research before claims.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The systems, algorithms and evaluation methodology required to validate persistent-state inference — shown with their real stage, not a marketing one.
        </p>

        <div className="mt-14 border-t border-border">
          <ul>
            {ENTRIES.map((entry) => {
              const style = STATUS_STYLE[entry.status]
              return (
                <li key={entry.index} className="border-b border-border">
                  <details className="group flex cursor-pointer list-none items-center gap-4 py-5 transition-colors duration-150 hover:bg-black/5 [&::-webkit-details-marker]:hidden">
                    <span className="font-mono text-[11px] tabular-nums text-text-muted">{entry.index}</span>
                    <span className="min-w-0 flex-1 font-display text-sm font-normal leading-[1.1] tracking-[-0.01em] text-text-primary transition-colors duration-150 group-hover:text-accent sm:text-base lg:text-lg">
                      {entry.title}
                    </span>
                    <span className="hidden items-center gap-2 sm:flex">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      <span className={`font-mono text-[10px] tracking-[0.18em] uppercase ${style.label}`}>
                        {entry.status}
                      </span>
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 16 8" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-2 w-4 shrink-0 text-text-muted transition-transform duration-200 group-hover:text-accent group-open:rotate-90">
                      <path d="M0 4 H12" />
                      <path d="M9 1 L14 4 L9 7" />
                    </svg>
                  </details>
                  <div className="pb-6 sm:pl-8">
                    <div className="border-l border-accent/40 pl-4">
                      <p className="max-w-2xl text-sm leading-6 text-text-secondary text-pretty">{entry.detail}</p>
                      <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase sm:hidden">
                        Status — {entry.status}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-10">
          <Link
            to="/research"
            className="group inline-flex items-center gap-2 border-b border-text-muted/50 pb-1 font-mono text-xs font-medium tracking-[0.18em] text-text-secondary uppercase transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            Explore research
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </Section>
  )
}
