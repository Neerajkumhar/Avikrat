import { TechSectionShell } from '../technology/TechSectionShell'
import { COMPANY_SURFACE } from './companySurface'

const PRINCIPLES = [
  {
    id: 'evidence',
    title: 'Evidence over assumptions',
    body: 'We prefer measured results to intuition, and we label the difference between an idea and a verified outcome.',
  },
  {
    id: 'architecture',
    title: 'Architecture matters',
    body: 'How inference is structured has more long-run leverage than optimising inside a fixed design.',
  },
  {
    id: 'trade-offs',
    title: 'Measure the trade-offs',
    body: 'Efficiency is not a single number. We report accuracy, memory, latency, and cost together — including what each gains at the expense of.',
  },
  {
    id: 'iterate',
    title: 'Build, test, revise',
    body: 'Ideas earn their place by surviving implementation. We build small, test honestly, and revise when the evidence points elsewhere.',
  },
]

/**
 * Principles — what guides the work.
 *
 * Four standing commitments on a 2×2 grid, hairline-separated. Numbered to read
 * as a set rather than a ranking.
 */
export function CompanyPrinciplesSection() {
  return (
    <TechSectionShell
      index="05"
      label="Principles"
      title="What guides the work."
      tone="raised"
      surface={COMPANY_SURFACE}
    >
      <ol className="grid border-t border-white/[0.08] sm:grid-cols-2">
        {PRINCIPLES.map((item, i) => (
          <li
            key={item.id}
            className={`border-b border-white/[0.08] py-8 sm:py-10 ${
              i % 2 === 0 ? 'sm:border-r sm:border-white/[0.08] sm:pr-10' : 'sm:pl-10'
            }`}
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[11px] tracking-[0.2em]" style={{ color: COMPANY_SURFACE.accent }}>
                {`0${i + 1}`}
              </span>
              <h3 className="font-display text-[clamp(1.15rem,2.1vw,1.4rem)] tracking-[-0.01em] text-[#F7F8FF]">
                {item.title}
              </h3>
            </div>
            <p className="mt-3 max-w-[460px] pl-8 text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              {item.body}
            </p>
          </li>
        ))}
      </ol>
    </TechSectionShell>
  )
}
