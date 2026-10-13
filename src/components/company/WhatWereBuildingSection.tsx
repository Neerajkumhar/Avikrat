import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { TechSectionShell } from '../technology/TechSectionShell'
import { COMPANY_SURFACE } from './companySurface'

const STEPS = [
  {
    id: 'research',
    to: '/research',
    title: 'Research',
    body: 'We define the architectural question and the conditions under which it should be tested.',
  },
  {
    id: 'implementation',
    to: '/models/qwen3-1.7b',
    title: 'Implementation',
    body: 'We build small, controlled implementations to study behavior directly rather than in the abstract.',
  },
  {
    id: 'evaluation',
    to: '/benchmarks',
    title: 'Evaluation',
    body: 'We measure outcomes against clear baselines — including the cases where the approach does not help.',
  },
]

/**
 * 04 — The Work.
 *
 * Research, implementation, and evaluation presented as a single connected
 * process rather than three separate cards. Each stage routes to where that
 * work lives. A horizontal pipeline on desktop, a vertical one on mobile.
 */
export function WhatWereBuildingSection() {
  return (
    <TechSectionShell
      index="04"
      label="The Work"
      title="From architectural question to measurable evidence."
      lede="One direction, carried from a first question through to a tested result — and reported honestly at every stage."
      surface={COMPANY_SURFACE}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-0">
        {STEPS.map((step, i) => (
          <Fragment key={step.id}>
            <Link
              to={step.to}
              className="group relative flex min-w-0 flex-col rounded-sm border border-white/[0.1] p-6 transition-colors hover:border-[#398BFF]/60 focus-visible:border-[#398BFF]/60 sm:p-7"
              style={{ backgroundColor: COMPANY_SURFACE.raised }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#6C7A99]">
                  {`0${i + 1}`}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#5D6784] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#398BFF]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-7 font-display text-[clamp(1.25rem,2.4vw,1.5rem)] tracking-[-0.01em] text-[#F7F8FF]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                {step.body}
              </p>

              <span className="mt-auto pt-7 font-mono text-[10px] tracking-[0.2em] text-[#9FB3FF] uppercase">
                {step.title}
              </span>
            </Link>

            {i < STEPS.length - 1 ? <StepConnector /> : null}
          </Fragment>
        ))}
      </div>
    </TechSectionShell>
  )
}

/** Horizontal connector on desktop, vertical on mobile. */
function StepConnector() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center lg:w-12 lg:shrink-0">
      <span className="hidden w-full items-center gap-1 lg:flex">
        <span className="h-px flex-1 bg-gradient-to-r from-[#398BFF]/50 to-[#8657FF]/50" />
        <ArrowRight className="h-3.5 w-3.5 text-[#398BFF]" strokeWidth={2} />
      </span>
      <span className="flex flex-col items-center py-0.5 lg:hidden">
        <span className="h-4 w-px bg-white/15" />
        <ArrowDown className="h-3.5 w-3.5 text-[#398BFF]/70" strokeWidth={2} />
      </span>
    </span>
  )
}
