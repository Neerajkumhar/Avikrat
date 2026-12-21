import { TechSectionShell } from '../technology/TechSectionShell'
import { QWEN_SURFACE } from './qwenSurface'

const QUESTIONS = [
  {
    index: '01',
    title: 'Memory Footprint',
    question: 'How does memory usage evolve as context accumulates?',
  },
  {
    index: '02',
    title: 'Inference Economics',
    question: 'What are the compute and infrastructure costs under comparable conditions?',
  },
  {
    index: '03',
    title: 'Context Retention',
    question: 'How well does the approach preserve useful historical information?',
  },
  {
    index: '04',
    title: 'Output Quality',
    question: 'Does generated output retain quality compared with a conventional inference baseline?',
  },
] as const

/**
 * Section 03 — the research questions.
 *
 * Four numbered cells, open editorial framing, no cards. Each states a
 * question rather than an outcome — the point of the section is that these are
 * open, and none of them has an answer yet.
 */
export function WhyItMattersSection() {
  return (
    <TechSectionShell
      id="why-it-matters"
      index="03"
      label="Research questions"
      title="Long-running inference deserves a closer look."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      lede="As sessions grow longer, the cost and quality of inference stop being fixed. These are the questions the demonstration is built to interrogate — open, not answered."
      surface={{ base: QWEN_SURFACE.base, raised: QWEN_SURFACE.secondary, accent: QWEN_SURFACE.accent }}
    >
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 sm:gap-y-16">
        {QUESTIONS.map((q) => (
          <div key={q.index} className="border-t border-white/[0.08] pt-6">
            <p
              aria-hidden="true"
              className="font-display text-3xl leading-none font-normal tracking-[-0.02em] text-[#D2D2D7]"
            >
              {q.index}
            </p>
            <h3 className="mt-5 font-display text-xl leading-tight font-normal tracking-[-0.02em] text-[#1D1D1F] sm:text-[22px]">
              {q.title}
            </h3>
            <p className="mt-3 max-w-[380px] text-[15px] leading-[1.7] text-[#555555] text-pretty sm:text-base">
              {q.question}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-[620px] font-mono text-[11px] leading-[1.8] tracking-[0.12em] text-[#6E6E73] uppercase">
        Stated as research questions. No result is implied, and none is claimed
        until it is measured and verified.
      </p>
    </TechSectionShell>
  )
}
