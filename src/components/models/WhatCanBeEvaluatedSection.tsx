import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { MODELS_SURFACE } from './modelsSurface'

const DIMENSIONS = [
  {
    index: '01',
    title: 'Memory Footprint',
    body: 'Resources sustained as context and session length grow.',
  },
  {
    index: '02',
    title: 'Inference Cost',
    body: 'Compute and infrastructure required to run long-running inference.',
  },
  {
    index: '03',
    title: 'Tokens per Second',
    body: 'Sustained generation throughput under documented conditions.',
  },
  {
    index: '04',
    title: 'Time to First Token',
    body: 'Latency to the first generated token.',
  },
  {
    index: '05',
    title: 'Long-Context Performance',
    body: 'System behavior as accumulated context grows.',
  },
  {
    index: '06',
    title: 'Output Quality Retention',
    body: 'Quality held against conventional inference at equivalent cost.',
  },
] as const

/**
 * Section 03 — what an inference architecture can be evaluated on.
 *
 * The same catalog rhythm as the Benchmarks page's dimensions: hairline-divided
 * open cells with large Isometra numerals, no bordered cards. The section
 * closes with a real route to the Benchmarks page rather than advertising
 * numbers this page does not have.
 */
export function WhatCanBeEvaluatedSection() {
  return (
    <TechSectionShell
      id="what-can-be-evaluated"
      index="03"
      label="Evaluation scope"
      title="Evaluate the system, not just the model."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,58px)]!"
      lede="The dimensions below describe an inference architecture — not a model. They are what AVIKRAT's evaluation framework measures before any performance claim is made."
      surface={MODELS_SURFACE}
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {DIMENSIONS.map((d) => (
          <div key={d.index} className="border-t border-white/[0.08] pt-6">
            <p
              aria-hidden="true"
              className="font-display text-3xl leading-none font-normal tracking-[-0.02em] text-[#39415A]"
            >
              {d.index}
            </p>
            <h3 className="mt-4 font-display text-lg leading-tight font-normal tracking-[-0.02em] text-[#F7F8FF] xl:text-xl">
              {d.title}
            </h3>
            <p className="mt-3 max-w-[300px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
              {d.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.06] pt-8 lg:mt-16">
        <p className="max-w-[440px] font-mono text-[9px] leading-[1.7] tracking-[0.12em] text-[#5D6784] uppercase">
          The framework and current measurement status live on the Benchmarks
          page.
        </p>
        <Button to="/benchmarks" variant="outline" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            View the Benchmarks
          </span>
        </Button>
      </div>
    </TechSectionShell>
  )
}