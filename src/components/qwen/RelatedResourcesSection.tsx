import { Link } from 'react-router-dom'
import { TechSectionShell } from '../technology/TechSectionShell'
import { QWEN_SURFACE } from './qwenSurface'

const RESOURCES = [
  {
    title: 'Technology',
    body: 'Explore the persistent-state architecture.',
    to: '/technology',
  },
  {
    title: 'Benchmarks',
    body: 'Review the evaluation methodology.',
    to: '/benchmarks',
  },
  {
    title: 'Models',
    body: 'Return to the model overview.',
    to: '/models',
  },
] as const

/**
 * Section 06 — onward navigation.
 *
 * Three quiet links back into the rest of the site. Thin dividers, a mono
 * index, and an arrow that eases on hover — no cards, no icons.
 */
export function RelatedResourcesSection() {
  return (
    <TechSectionShell
      id="related"
      index="06"
      label="Related"
      tone="raised"
      title="Explore the wider system."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      lede="This demonstration is one thread of a larger research program. Follow it through the architecture, the evaluation framework, or the models overview."
      surface={{ base: QWEN_SURFACE.base, raised: QWEN_SURFACE.secondary, accent: QWEN_SURFACE.accent }}
    >
      <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-[#F5F5F7] sm:grid-cols-2 lg:grid-cols-3">
        {RESOURCES.map((r, i) => (
          <Link
            key={r.to}
            to={r.to}
            className="group flex flex-col justify-between gap-8 bg-[#F5F5F7] p-7 transition-colors duration-200 hover:bg-[#F5F5F7] focus-visible:bg-[#F5F5F7] focus-visible:outline-none sm:p-8"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#6E6E73] uppercase">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 font-display text-2xl leading-tight font-normal tracking-[-0.02em] text-[#1D1D1F] transition-colors duration-200 group-hover:text-[#0071E3]">
                {r.title}
              </h3>
              <p className="mt-3 max-w-[280px] text-sm leading-[1.7] text-[#555555] text-pretty">
                {r.body}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#6E6E73] uppercase transition-colors duration-200 group-hover:text-[#0071E3]"
            >
              Open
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
        ))}
      </div>
    </TechSectionShell>
  )
}
