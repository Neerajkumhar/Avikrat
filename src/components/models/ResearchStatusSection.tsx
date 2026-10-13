import { TechSectionShell } from '../technology/TechSectionShell'
import { MODELS_SURFACE } from './modelsSurface'
import { models } from '../../data/models'
import { hiddenStateSimulator } from '../../data/research'

type StageStatus = 'research' | 'proof' | 'pending' | 'developing'

const STAGES: { title: string; body: string; status: StageStatus; source: string }[] = [
  {
    title: 'Persistent-state research',
    body: 'Long-context inference, persistent hidden state, architecture, and state compression studies.',
    status: 'research',
    source: 'researchTopics — phase “Active research”',
  },
  {
    title: 'Hidden State Simulator',
    body: 'A proof-of-concept prototype simulating persistent-state behaviour to make the research question measurable.',
    status: 'proof',
    source: `hiddenStateSimulator — phase “${hiddenStateSimulator.phase}”`,
  },
  {
    title: 'Qwen3-1.7B demonstration',
    body: 'The first open-weight model carried by the AVIKRAT architecture in an initial research demonstration.',
    status: 'pending',
    source: `models[0] — status “${models[0].status}”`,
  },
  {
    title: 'Production-scale validation',
    body: 'Infrastructure and a benchmark suite in development; no measurements published.',
    status: 'developing',
    source: 'Benchmarks page — milestone “In development”',
  },
]

function StatusTag({ status }: { status: StageStatus }) {
  const config: Record<StageStatus, { label: string; cls: string; dot: string }> = {
    research: {
      label: 'Active research',
      cls: 'border-[#398BFF]/40 bg-[#398BFF]/[0.06] text-[#9FB3FF]',
      dot: 'bg-[#398BFF] shadow-[0_0_8px_rgba(57,143,255,0.7)]',
    },
    proof: {
      label: 'Proof of concept',
      cls: 'border-[#8657FF]/40 bg-[#8657FF]/[0.06] text-[#C6B9FF]',
      dot: 'bg-[#8657FF] shadow-[0_0_8px_rgba(134,87,255,0.7)]',
    },
    pending: {
      label: 'Pending validation',
      cls: 'border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] text-[#C9B368]',
      dot: 'bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]',
    },
    developing: {
      label: 'In development',
      cls: 'border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] text-[#C9B368]',
      dot: 'bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]',
    },
  }
  const c = config[status]

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 self-start rounded-[1px] border px-2.5 py-1 ${c.cls}`}
    >
      <span aria-hidden="true" className={`h-[5px] w-[5px] rounded-[1px] ${c.dot}`} />
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">{c.label}</span>
    </span>
  )
}

/**
 * Section 05 — the research timeline, rendered honestly.
 *
 * A typographic progression down a hairline rail, not a dashboard of progress
 * bars. Every stage label is keyed to the actual project data behind it and
 * reads from that data's phase/status — nothing is marked further along than
 * the evidence supports.
 */
export function ResearchStatusSection() {
  return (
    <TechSectionShell
      id="research-status"
      index="05"
      label="Research status"
      title="Built through experiments. Proven through evidence."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,58px)]!"
      lede="The current stage is research. Each line below reflects the project's actual state — no milestone is marked further along than the evidence supports."
      surface={MODELS_SURFACE}
    >
      <ol className="relative max-w-[880px]">
        <div
          aria-hidden="true"
          className="absolute top-[6px] bottom-[6px] left-[4px] w-px bg-white/10"
        />
        {STAGES.map((stage) => (
          <li key={stage.title} className="relative flex flex-col gap-3 border-t border-white/[0.06] py-6 pl-8 first:border-t-0 first:pt-0 sm:flex-row sm:items-start sm:justify-between">
            <span
              aria-hidden="true"
              className={`absolute top-[24px] left-0 h-[9px] w-[9px] rounded-[1px] border ${
                stage.status === 'research'
                  ? 'border-transparent bg-[#398BFF] shadow-[0_0_10px_rgba(57,143,255,0.7)]'
                  : stage.status === 'proof'
                    ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF]'
                    : 'border-[#5D6784] bg-[#0D1020]'
              }`}
            />
            <div className="min-w-0">
              <h3 className="font-display text-[15px] leading-snug font-normal tracking-[-0.02em] text-[#F7F8FF] sm:text-lg">
                {stage.title}
              </h3>
              <p className="mt-2 max-w-[520px] text-[13px] leading-[1.6] text-[#A1A9BF]">
                {stage.body}
              </p>
              <p className="mt-3 font-mono text-[8px] tracking-[0.14em] text-[#4A5570] uppercase">
                {stage.source}
              </p>
            </div>
            <StatusTag status={stage.status} />
          </li>
        ))}
      </ol>

      <p className="mt-8 max-w-[560px] font-mono text-[9px] leading-[1.7] tracking-[0.12em] text-[#5D6784] uppercase">
        Status key — active research · proof of concept · pending validation ·
        in development. None of these is “completed”.
      </p>
    </TechSectionShell>
  )
}