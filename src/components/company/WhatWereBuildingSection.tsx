import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, ArrowDown } from 'lucide-react'
import { Section } from '../layout/Section'

const STEPS = [
  { id: 'research', to: '/research', title: 'Research', body: 'We define the architectural question and the conditions under which it should be tested.' },
  { id: 'implementation', to: '/models', title: 'Implementation', body: 'We build small, controlled implementations to study behavior directly rather than in the abstract.' },
  { id: 'evaluation', to: '/benchmarks', title: 'Evaluation', body: 'We measure outcomes against clear baselines — including the cases where the approach does not help.' },
]

export function WhatWereBuildingSection() {
  return (
    <Section tone="sunken" id="the-work" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            04 — The Work
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          From architectural question to measurable evidence.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          One direction, carried from a first question through to a tested result —
          and reported honestly at every stage.
        </p>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-0">
          {STEPS.map((step, i) => (
            <Fragment key={step.id}>
              <Link
                to={step.to}
                className="group relative flex min-w-0 flex-col rounded-xl border border-border bg-surface-raised p-6 transition-colors hover:border-accent focus-visible:border-accent sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-text-muted">{`0${i + 1}`}</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" strokeWidth={1.8} aria-hidden="true" />
                </div>

                <h3 className="mt-7 font-display text-[clamp(1.25rem,2.4vw,1.5rem)] tracking-[-0.01em] text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-text-secondary">
                  {step.body}
                </p>

                <span className="mt-auto pt-7 font-mono text-[10px] tracking-[0.2em] text-text-muted uppercase">
                  {step.title}
                </span>
              </Link>

              {i < STEPS.length - 1 ? <StepConnector /> : null}
            </Fragment>
          ))}
        </div>
      </div>
    </Section>
  )
}

function StepConnector() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center lg:w-12 lg:shrink-0">
      <span className="hidden w-full items-center gap-1 lg:flex">
        <span className="h-px flex-1 bg-gradient-to-r from-accent/40 to-accent/20" />
        <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
      </span>
      <span className="flex flex-col items-center py-0.5 lg:hidden">
        <span className="h-4 w-px bg-border" />
        <ArrowDown className="h-3.5 w-3.5 text-accent/70" strokeWidth={2} />
      </span>
    </span>
  )
}
