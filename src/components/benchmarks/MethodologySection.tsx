import { TechSectionShell } from '../technology/TechSectionShell'
import { BM_SURFACE } from './benchmarksSurface'

const PRINCIPLES = [
  {
    index: '01',
    title: 'Same base model',
    body: 'Used for both configurations wherever applicable.',
  },
  {
    index: '02',
    title: 'Documented hardware and runtime configuration',
    body: 'Reported so runs can be reproduced.',
  },
  {
    index: '03',
    title: 'Recorded model and software versions',
    body: 'Pinned for every experiment.',
  },
  {
    index: '04',
    title: 'Controlled prompt, context, and generation settings',
    body: 'Identical inputs across both configurations.',
  },
  {
    index: '05',
    title: 'Consistent measurement of memory, latency, throughput, and cost',
    body: 'The same collection method is used on every run.',
  },
  {
    index: '06',
    title: 'Output quality evaluated alongside efficiency',
    body: 'Quality is part of the comparison, not a separate claim.',
  },
  {
    index: '07',
    title: 'Reported limitations and reproducibility details',
    body: 'Published with every result.',
  },
] as const

const KNOBS = [
  { label: 'Hardware runtime', at: '18%' },
  { label: 'Run-time configuration', at: '62%' },
  { label: 'Model & software versions', at: '35%' },
  { label: 'Prompt & context settings', at: '54%' },
  { label: 'Generation settings', at: '27%' },
  { label: 'Measurement collection', at: '46%' },
] as const

function ControlPanel() {
  return (
    <div className="rounded-[2px] border border-[#242A40] bg-[#0D1020]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
        <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
          Evaluation control
        </p>
        <p className="font-mono text-[9px] tracking-[0.2em] text-[#398BFF] uppercase">
          Documented
        </p>
      </div>

      <div className="px-5 py-5">
        {/* The constraint that makes the comparison valid */}
        <div className="border border-[#398BFF]/40 bg-[#398BFF]/[0.06] px-4 py-3">
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Constraint
          </p>
          <p className="mt-1.5 bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text font-display text-lg leading-none font-normal text-transparent">
            Same base model
          </p>
          <p className="mt-1.5 text-[12px] leading-[1.5] text-[#A1A9BF]">
            Used for both configurations.
          </p>
        </div>

        {/* Knobs — fixed before a run, reported with it */}
        <div className="mt-5 space-y-4">
          {KNOBS.map((knob) => (
            <div key={knob.label}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#8E9AB2] uppercase">
                  {knob.label}
                </p>
                <p className="font-mono text-[9px] tracking-[0.16em] text-[#5D6784] uppercase">
                  Fixed
                </p>
              </div>
              <div className="relative mt-2 h-px bg-white/10">
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border border-[#398BFF]/60 bg-[#0D1020]"
                  style={{ left: knob.at }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 font-mono text-[9px] leading-[1.6] tracking-[0.12em] text-[#5D6784] uppercase">
          Knobs are fixed before a run,
          <br />
          reported with the result.
        </p>
      </div>
    </div>
  )
}

/**
 * Section 03 — principles of a credible comparison.
 *
 * A numbered protocol sequence on the left; a restrained "evaluation control"
 * panel on the right whose knobs are shown fixed and documented — never an
 * executed result.
 */
export function MethodologySection() {
  return (
    <TechSectionShell
      id="methodology"
      index="03"
      label="Methodology"
      title="Measure before making claims."
      lede="A credible comparison is a controlled experiment. These principles govern every measurement before it can be published — listing them is not a claim that one has already been recorded."
      titleClassName="lg:text-[clamp(40px,3.8vw,58px)]"
      surface={BM_SURFACE}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <ol className="lg:col-span-7">
          {PRINCIPLES.map((p) => (
            <li key={p.index} className="flex gap-5 border-t border-white/[0.06] py-4 first:border-t-0 first:pt-0 last:pb-0">
              <span className="pt-0.5 font-mono text-[11px] leading-none tracking-[0.14em] text-[#398BFF]">
                {p.index}
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] leading-snug font-medium text-[#F7F8FF]">
                  {p.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#A1A9BF]">
                  {p.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="lg:col-span-5 lg:pt-2">
          <ControlPanel />
        </div>
      </div>
    </TechSectionShell>
  )
}