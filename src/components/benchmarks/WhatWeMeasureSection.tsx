import { TechSectionShell } from '../technology/TechSectionShell'
import { BM_SURFACE } from './benchmarksSurface'

const DIMENSIONS = [
  {
    index: '01',
    title: 'Memory Footprint',
    body: 'Measure the memory required to sustain inference as context and session duration increase.',
  },
  {
    index: '02',
    title: 'Inference Cost',
    body: 'Evaluate the compute and infrastructure requirements of long-running inference.',
  },
  {
    index: '03',
    title: 'Tokens per Second',
    body: 'Measure sustained generation throughput under documented evaluation conditions.',
  },
  {
    index: '04',
    title: 'Time to First Token',
    body: 'Measure latency before the first generated token is returned.',
  },
  {
    index: '05',
    title: 'Long-Context Performance',
    body: 'Evaluate system behavior as accumulated context grows during a session.',
  },
  {
    index: '06',
    title: 'Output Quality Retention',
    body: 'Compare output quality against conventional inference under equivalent evaluation conditions.',
  },
] as const

/**
 * Section 01 — the six evaluation dimensions.
 *
 * Open editorial grid (3/2/1 columns), large Isometra numerals, per-cell top
 * hairline. No bordered cards: the framework reads as a catalog, not a
 * dashboard.
 */
export function WhatWeMeasureSection() {
  return (
    <TechSectionShell
      id="what-we-measure"
      index="01"
      label="Evaluation framework"
      title="Six dimensions. One evaluation framework."
      lede="Each dimension is measured under the same documented conditions, on the same underlying model, for both configurations."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,58px)]!"
      surface={BM_SURFACE}
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {DIMENSIONS.map((d) => (
          <div key={d.index} className="border-t border-white/[0.08] pt-6">
            <p
              aria-hidden="true"
              className="font-display text-3xl leading-none font-normal tracking-[-0.02em] text-[#D2D2D7]"
            >
              {d.index}
            </p>
            <h3 className="mt-4 font-display text-lg leading-tight font-normal tracking-[-0.02em] text-[#1D1D1F] xl:text-xl">
              {d.title}
            </h3>
            <p className="mt-3 max-w-[300px] text-sm leading-[1.7] text-[#555555] text-pretty sm:text-[15px]">
              {d.body}
            </p>
          </div>
        ))}
      </div>
    </TechSectionShell>
  )
}