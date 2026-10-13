import { TechSectionShell } from '../technology/TechSectionShell'
import { MODELS_SURFACE } from './modelsSurface'

const STREAMS = [
  {
    header: '01 — Existing models',
    title: 'Existing Models',
    body: 'Explore the architecture with existing language models rather than presenting AVIKRAT as a replacement model.',
    core: false,
  },
  {
    header: '02 — Persistent state',
    title: 'Persistent State',
    body: 'Investigate how historical information can be represented and retained across inference steps.',
    core: true,
  },
  {
    header: '03 — Validation first',
    title: 'Validation First',
    body: 'Evaluate memory, compute, latency, throughput, and output quality before making performance claims.',
    core: false,
  },
] as const

/**
 * Section 04 — scope, drawn as three research streams.
 *
 * Intentional absence of a supported-model list: the page states the research
 * direction and then names what is not claimed (no compatibility matrix, no
 * deployment API). The persistent-state thread carries the accent as the core
 * of the work; the other two read as the discipline around it.
 */
export function CompatibilitySection() {
  return (
    <TechSectionShell
      id="scope"
      index="04"
      label="Compatibility & scope"
      tone="raised"
      title="Designed around the inference layer."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,58px)]!"
      lede="The research direction treats the inference architecture — not any particular model — as the layer being designed. What follows is scope, not a spec sheet."
      surface={MODELS_SURFACE}
    >
      <div className="grid gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2 xl:grid-cols-3">
        {STREAMS.map((stream) => (
          <div
            key={stream.header}
            className="flex flex-col bg-[#0A0E1C] p-6 sm:p-8"
          >
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#6C7A99] uppercase">
              {stream.header}
            </p>
            <h3
              className={`mt-5 font-display text-2xl leading-tight font-normal tracking-[-0.02em] sm:text-[26px] ${
                stream.core
                  ? 'bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent'
                  : 'text-[#F7F8FF]'
              }`}
            >
              {stream.title}
            </h3>
            <p className="mt-4 max-w-[340px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
              {stream.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-[640px] font-mono text-[9px] leading-[1.9] tracking-[0.12em] text-[#5D6784] uppercase">
        These are research goals, not implemented capabilities. No supported-model
        list, compatibility matrix, production integration, API, or deployment
        guarantee is claimed here.
      </p>
    </TechSectionShell>
  )
}