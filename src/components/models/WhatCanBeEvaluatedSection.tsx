import { Section } from '../layout/Section'

const DIMENSIONS = [
  { index: '01', title: 'Memory Footprint', body: 'Resources sustained as context and session length grow.' },
  { index: '02', title: 'Inference Cost', body: 'Compute and infrastructure required to run long-running inference.' },
  { index: '03', title: 'Tokens per Second', body: 'Sustained generation throughput under documented conditions.' },
  { index: '04', title: 'Time to First Token', body: 'Latency to the first generated token.' },
  { index: '05', title: 'Long-Context Performance', body: 'System behavior as accumulated context grows.' },
  { index: '06', title: 'Output Quality Retention', body: 'Quality held against conventional inference at equivalent cost.' },
] as const

export function WhatCanBeEvaluatedSection() {
  return (
    <Section tone="sunken" id="what-can-be-evaluated" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            03 — Evaluation scope
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.3rem,5.4vw,3.5rem)] sm:text-[clamp(2rem,5vw,3.5rem)] lg:text-[clamp(40px,3.8vw,58px)]">
          Evaluate the system, not just the model.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          The dimensions below describe an inference architecture — not a model.
          They are what AVIKRAT's evaluation framework measures before any performance claim is made.
        </p>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {DIMENSIONS.map((d) => (
            <div key={d.index} className="glass-panel p-6 md:p-8">
              <p className="font-display text-3xl leading-none font-normal tracking-[-0.02em] text-accent">{d.index}</p>
              <h3 className="mt-4 font-display text-lg leading-tight font-normal tracking-[-0.02em] text-text-primary xl:text-xl">{d.title}</h3>
              <p className="mt-3 max-w-[300px] text-sm leading-[1.7] text-text-secondary text-pretty sm:text-[15px]">{d.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <p className="max-w-[440px] font-mono text-[9px] leading-[1.7] tracking-[0.12em] text-text-muted uppercase">
            The framework and current measurement status live on the Benchmarks page.
          </p>
        </div>
      </div>
    </Section>
  )
}
