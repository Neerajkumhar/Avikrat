import { Link } from 'react-router-dom'
import { TechSectionShell } from '../technology/TechSectionShell'
import { RESOURCES_SURFACE } from './resourcesSurface'

const STEPS = [
  {
    index: '01',
    title: 'Technology',
    description:
      'Start with the architecture: what a persistent state is, and what changes relative to a conventional context window.',
    to: '/technology',
  },
  {
    index: '02',
    title: 'Research',
    description:
      'See the questions the architecture is built to answer, and how the work is framed and tested.',
    to: '/research',
  },
  {
    index: '03',
    title: 'Benchmarks',
    description:
      'Understand what will be measured, how the methodology is built, and why nothing is reported early.',
    to: '/benchmarks',
  },
  {
    index: '04',
    title: 'Model demonstration',
    description:
      'Follow the idea to the Qwen3-1.7B demonstration, where the architecture is applied to a real base model.',
    to: '/models/qwen3-1.7b',
  },
] as const

/**
 * 05 — Suggested reading path.
 *
 * A four-step sequence, numbered and connected by a single hairline rail on wide
 * screens and stacked on narrow ones. It is a default order, not a gate — each
 * step is an independent link.
 */
export function ReadingPathSection() {
  return (
    <TechSectionShell
      id="reading-path"
      index="05"
      label="Suggested reading path"
      title="Read it in order."
      lede="If you are new to the work, this is the shortest route through it — architecture, then research, then measurement, then the demonstration."
      tone="raised"
      surface={RESOURCES_SURFACE}
    >
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {STEPS.map((s) => (
          <li key={s.index} className="relative">
            <Link
              to={s.to}
              className="group flex h-full flex-col border-t border-white/[0.08] pt-6 transition-colors duration-200 hover:border-[#0071E3]/50 focus-visible:border-[#0071E3]/60"
            >
              <div className="flex items-center gap-4">
                <span
                  className="font-display text-3xl leading-none font-normal tracking-[-0.02em] text-[#0071E3] transition-colors duration-200 group-hover:text-[#0071E3]"
                >
                  {s.index}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <h3 className="mt-5 font-display text-xl leading-snug font-normal tracking-[-0.01em] text-[#1D1D1F] transition-colors duration-200 group-hover:text-[#0071E3]">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#555555] text-pretty">
                {s.description}
              </p>

              <span
                aria-hidden="true"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#6E6E73] uppercase transition-colors duration-200 group-hover:text-[#0071E3]"
              >
                Start
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  fill="none"
                >
                  <path
                    d="M2 8h11M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </TechSectionShell>
  )
}
