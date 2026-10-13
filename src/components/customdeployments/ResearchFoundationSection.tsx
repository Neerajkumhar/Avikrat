import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE } from './deploySurface'

const FOCUS = [
  { label: 'Base model', value: 'Qwen3-1.7B' },
  { label: 'Research focus', value: 'Persistent-state inference' },
  {
    label: 'Evaluation focus',
    value: 'Memory · latency · throughput · context scaling · output quality',
  },
  { label: 'Current status', value: 'Research direction · pending validation' },
]

/**
 * Section 06 — the research foundation.
 *
 * Every deployment story starts from a measurable baseline, and here that
 * baseline is the documented Qwen3-1.7B demonstration. Status is stated as a
 * research direction, not a finished capability, and the CTA routes to the
 * model page where the real detail lives.
 */
export function ResearchFoundationSection() {
  return (
    <TechSectionShell
      id="foundation"
      index="06"
      label="Research foundation"
      title={
        <>
          Start with a{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            measurable baseline.
          </span>
        </>
      }
      lede="A deployment is built on a reference point, not an assertion. The work begins from a documented open-weight model so that any change can be measured against something real."
      tone="raised"
      surface={DEPLOY_SURFACE}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-6">
          <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FOCUS.map((row) => (
              <div key={row.label} className="flex flex-col gap-1.5 py-4 sm:flex-row sm:gap-6">
                <dt className="w-40 shrink-0 font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase sm:pt-0.5">
                  {row.label}
                </dt>
                <dd className="text-sm leading-[1.6] text-[#F7F8FF] text-pretty">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9">
            <Button to="/models/qwen3-1.7b" variant="outline" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">
                Explore the Model Demonstration
              </span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-sm border border-white/[0.08] bg-[#0D1020] p-6 sm:p-8">
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#6C7A99] uppercase">
              What the baseline gives us
            </p>
            <p className="mt-5 text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              With a known open-weight model as the starting point, the question
              becomes empirical: how does the architecture behave on a real
              workload, and how does that compare with the conventional path run
              under the same conditions?
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-[#8C95AE] text-pretty">
              AVIKRAT does not claim to have trained this model, and the
              architecture does not replace its weights — it changes how context
              and state are carried around them.
            </p>
          </div>
        </div>
      </div>
    </TechSectionShell>
  )
}
