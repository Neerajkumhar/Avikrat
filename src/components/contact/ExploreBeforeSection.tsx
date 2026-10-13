import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TechSectionShell } from '../technology/TechSectionShell'
import { CONTACT_SURFACE } from './contactSurface'

const PANELS = [
  {
    id: 'technology',
    title: 'Technology',
    body: 'The architecture behind persistent-state inference — how context is carried rather than recomputed.',
    to: '/technology',
    cta: 'Explore Technology',
  },
  {
    id: 'benchmarks',
    title: 'Benchmarks',
    body: 'The current state of measurement — every figure published only once it has been validated.',
    to: '/benchmarks',
    cta: 'View Benchmarks',
  },
  {
    id: 'research',
    title: 'Research',
    body: 'The questions, methods, and reasoning that shape the architecture.',
    to: '/research',
    cta: 'Read Research',
  },
]

/**
 * "Explore before reaching out" — three existing pages that answer most first
 * questions. Routing the reader to what already exists keeps the contact form
 * for what genuinely needs a human.
 */
export function ExploreBeforeSection() {
  return (
    <TechSectionShell
      index="03"
      label="Explore before reaching out"
      title="Get to know the architecture."
      lede="Several questions are answered in depth elsewhere. If your question is already covered, the page is a faster path than waiting on a reply."
      tone="raised"
      surface={CONTACT_SURFACE}
    >
      <div className="grid gap-6 sm:grid-cols-3">
        {PANELS.map((panel) => (
          <Link
            key={panel.id}
            to={panel.to}
            className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-white/[0.1] bg-[#0D1020] p-7 transition-colors duration-200 hover:border-[#398BFF]/45 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#398BFF]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div>
              <h3 className="font-display text-xl tracking-[-0.01em] text-[#F7F8FF]">
                {panel.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">{panel.body}</p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 font-display text-[11px] tracking-[0.2em] text-[#9FB3FF] uppercase">
              {panel.cta}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </TechSectionShell>
  )
}
