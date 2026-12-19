import { Section } from '../layout/Section'
import { models } from '../../data/models'

type StageStatus = 'research' | 'proof' | 'pending' | 'developing'

const STAGES: { title: string; body: string; status: StageStatus; source: string }[] = [
  {
    title: 'Persistent-state research',
    body: 'Long-context inference, persistent hidden state, architecture, and state compression studies.',
    status: 'research',
    source: 'Research topics — phase "Active research"',
  },
  {
    title: 'Hidden State Simulator',
    body: 'A proof-of-concept prototype simulating persistent-state behaviour to make the research question measurable.',
    status: 'proof',
    source: 'Hidden State Simulator — proof of concept',
  },
  {
    title: 'Qwen3-1.7B demonstration',
    body: 'The first open-weight model carried by the AVIKRAT architecture in an initial research demonstration.',
    status: 'pending',
    source: `Qwen3-1.7B — status "${models[0].status}"`,
  },
  {
    title: 'Production-scale validation',
    body: 'Infrastructure and a benchmark suite in development; no measurements published.',
    status: 'developing',
    source: 'Benchmarks page — milestone "In development"',
  },
]

function StatusTag({ status }: { status: StageStatus }) {
  const config: Record<StageStatus, { label: string; cls: string; dot: string }> = {
    research: { label: 'Active research', cls: 'border-accent/40 bg-accent/10 text-accent', dot: 'bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]' },
    proof: { label: 'Proof of concept', cls: 'border-accent/40 bg-accent/10 text-accent', dot: 'bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]' },
    pending: { label: 'Pending validation', cls: 'border-text-muted bg-black/5 text-text-muted', dot: 'bg-text-muted' },
    developing: { label: 'In development', cls: 'border-text-muted bg-black/5 text-text-muted', dot: 'bg-text-muted' },
  }
  const c = config[status]

  return (
    <span className={`inline-flex shrink-0 items-center gap-2 self-start rounded-[1px] border px-2.5 py-1 ${c.cls}`}>
      <span aria-hidden="true" className={`h-[5px] w-[5px] rounded-[1px] ${c.dot}`} />
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">{c.label}</span>
    </span>
  )
}

export function ResearchStatusSection() {
  return (
    <Section tone="sunken" id="research-status" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            05 — Research status
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.3rem,5.4vw,3.5rem)] sm:text-[clamp(2rem,5vw,3.5rem)] lg:text-[clamp(40px,3.8vw,58px)]">
          Built through experiments. Proven through evidence.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The current stage is research. Each line below reflects the project's actual state —
          no milestone is marked further along than the evidence supports.
        </p>

        <ol className="mt-14 relative max-w-[880px]">
          <div aria-hidden="true" className="absolute top-[6px] bottom-[6px] left-[4px] w-px bg-border" />
          {STAGES.map((stage) => (
            <li key={stage.title} className="relative flex flex-col gap-3 border-t border-border py-6 pl-8 first:border-t-0 first:pt-0 sm:flex-row sm:items-start sm:justify-between">
              <span
                aria-hidden="true"
                className={`absolute top-[24px] left-0 h-[9px] w-[9px] rounded-[1px] border ${stage.status === 'research' || stage.status === 'proof' ? 'border-transparent bg-accent shadow-[0_0_10px_rgba(0,113,227,0.5)]' : 'border-border bg-surface'}`}
              />
              <div className="min-w-0">
                <h3 className="font-display text-[15px] leading-snug font-normal tracking-[-0.02em] text-text-primary sm:text-lg">{stage.title}</h3>
                <p className="mt-2 max-w-[520px] text-[13px] leading-[1.6] text-text-secondary">{stage.body}</p>
                <p className="mt-3 font-mono text-[8px] tracking-[0.14em] text-text-muted uppercase">{stage.source}</p>
              </div>
              <StatusTag status={stage.status} />
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-[560px] font-mono text-[9px] leading-[1.7] tracking-[0.12em] text-text-muted uppercase">
          Status key — active research · proof of concept · pending validation ·
          in development. None of these is "completed".
        </p>
      </div>
    </Section>
  )
}
