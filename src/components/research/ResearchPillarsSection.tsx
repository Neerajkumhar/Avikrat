import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'

const PILLARS = [
  {
    index: '01',
    title: 'Persistent-State Architecture',
    body: 'Investigate how historical information can be represented and retained across inference steps.',
  },
  {
    index: '02',
    title: 'Memory and Compute',
    body: 'Measure memory consumption and computational requirements as context and session duration increase.',
  },
  {
    index: '03',
    title: 'Long-Context Behavior',
    body: 'Evaluate how the approach handles historical information, recent context, and extended interactions.',
  },
  {
    index: '04',
    title: 'Output Quality',
    body: 'Assess whether generated outputs preserve relevant information and quality compared with a conventional inference baseline.',
  },
]

/**
 * Section 02 — the four research pillars.
 *
 * Part of AVIKRAT's research programme stated as four questions, not four
 * products. Large indices carry the composition; thin rules and open space
 * separate them. No icons, no boxed cards — the typography does the framing so
 * the pillars read as research directions rather than feature tiles.
 */
export function ResearchPillarsSection() {
  return (
    <TechSectionShell
      id="pillars"
      index="02"
      label="Research pillars"
      title="Four questions worth measuring."
      tone="raised"
      titleClassName="text-[clamp(1.6rem,5.6vw,3.7rem)]! sm:text-[clamp(2.2rem,5vw,3.5rem)]! lg:text-[clamp(44px,3.8vw,56px)]!"
      surface={RESEARCH_SURFACE}
    >
      <div className="grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:gap-y-16">
        {PILLARS.map((pillar, i) => (
          <article
            key={pillar.index}
            className={`border-t border-white/[0.08] pt-7 ${
              i % 2 === 1 ? 'sm:pt-14 lg:pt-20' : ''
            }`}
          >
            <div className="flex items-baseline gap-5">
              <span
                aria-hidden="true"
                className="font-display text-[clamp(2.6rem,7vw,3.4rem)] leading-none font-normal tracking-[-0.02em] text-[#0071E3]/60 lg:text-[clamp(48px,3.6vw,64px)]"
              >
                {pillar.index}
              </span>
              <h3 className="font-display text-xl leading-[1.15] font-normal tracking-[-0.01em] text-[#1D1D1F] text-balance sm:text-[22px] lg:text-[26px]">
                {pillar.title}
              </h3>
            </div>
            <p className="mt-5 max-w-[440px] text-sm leading-[1.75] text-[#555555] text-pretty sm:text-[15px]">
              {pillar.body}
            </p>
          </article>
        ))}
      </div>
    </TechSectionShell>
  )
}
