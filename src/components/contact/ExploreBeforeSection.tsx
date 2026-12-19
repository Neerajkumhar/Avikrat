import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Section } from '../layout/Section'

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

export function ExploreBeforeSection() {
  return (
    <Section tone="sunken" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            03 — Explore before reaching out
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          Get to know the architecture.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          Several questions are answered in depth elsewhere. If your question is
          already covered, the page is a faster path than waiting on a reply.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {PANELS.map((panel) => (
            <Link
              key={panel.id}
              to={panel.to}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface-raised p-6 sm:p-8 transition-colors duration-200 hover:border-accent"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div>
                <h3 className="font-display text-xl tracking-[-0.01em] text-text-primary">{panel.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-text-secondary text-pretty">{panel.body}</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-display text-[11px] tracking-[0.2em] text-accent uppercase">
                {panel.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  )
}
