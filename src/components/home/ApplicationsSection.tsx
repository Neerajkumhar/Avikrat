import type { ReactNode } from 'react'
import { Section } from '../layout/Section'

const GLYPHS: Record<string, ReactNode> = {
  agents: (
    <>
      <circle cx="10" cy="14" r="3.2" />
      <circle cx="24" cy="24" r="3.2" />
      <circle cx="38" cy="14" r="3.2" />
      <path d="M12.8 15.6 L21.4 22.4" />
      <path d="M26.6 22.4 L35.2 15.6" />
      <path d="M38 17.2 V30 H10 V17.2" />
      <path d="M22.4 30 L24 38 L25.6 30" />
    </>
  ),
  enterprise: (
    <>
      <rect x="9" y="10" width="30" height="28" />
      <path d="M9 18 H39" />
      <path d="M9 26 H39" />
      <path d="M15 14 H33" />
      <path d="M15 22 H33" />
      <path d="M15 30 H27" />
      <path d="M15 34 H23" />
    </>
  ),
  edge: (
    <>
      <rect x="14" y="14" width="20" height="20" />
      <rect x="20" y="20" width="8" height="8" />
      <path d="M18 14 V9 M24 14 V9 M30 14 V9" />
      <path d="M18 34 V39 M24 34 V39 M30 34 V39" />
      <path d="M14 18 H9 M14 24 H9 M14 30 H9" />
      <path d="M34 18 H39 M34 24 H39 M34 30 H39" />
    </>
  ),
  realtime: (
    <>
      <path d="M6 26 H16 L20 14 L26 34 L30 22 L34 26 H42" />
      <path d="M6 14 H12" />
      <path d="M36 14 H42" />
      <path d="M6 34 H12" />
      <path d="M36 34 H42" />
    </>
  ),
}

const APPLICATIONS = [
  { index: '01', glyph: 'agents', title: 'AI Agents', body: 'Multi-step agents accumulate observations and tool history, so per-step context cost compounds as a session runs.' },
  { index: '02', glyph: 'enterprise', title: 'Enterprise AI', body: 'Assistants and retrieval workloads that must hold context across an entire working session rather than one request.' },
  { index: '03', glyph: 'edge', title: 'Edge AI', body: 'Constrained and local deployments where memory headroom, not raw compute, is the binding limit.' },
  { index: '04', glyph: 'realtime', title: 'Real-Time AI', body: 'Interactive systems where per-token latency compounds against the length of the session so far.' },
] as const

export function ApplicationsSection() {
  return (
    <Section tone="glass" id="applications">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[2px] w-6 bg-accent" />
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase ">
            06 — Applications
          </p>
        </div>
        <h2 className="font-display text-balance font-semibold leading-[1.04] tracking-[-0.028em] text-text-primary text-[clamp(2rem,6vw,2.75rem)] lg:text-[clamp(2.5rem,3.4vw,3.25rem)]">
          Built for AI systems that don't stop.
        </h2>
        <p className="mt-6 max-w-[600px] text-[16px] leading-[1.7] text-text-secondary sm:text-[17px]">
          The operating conditions AVIKRAT's research targets — workloads where carrying context efficiently changes what is practical.
          These are areas of focus, not validated deployments.
        </p>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {APPLICATIONS.map((app) => (
            <article key={app.index} className="group border-t border-border pt-7">
              <div className="flex items-start justify-between gap-6">
                <span className="font-mono text-[11px] tracking-[0.2em] text-text-muted tabular-nums">
                  {app.index}
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="h-10 w-10 shrink-0 text-text-muted transition-colors duration-200 group-hover:text-accent"
                >
                  {GLYPHS[app.glyph]}
                </svg>
              </div>
              <h3 className="mt-8 font-display text-[22px] font-semibold leading-[1.1] tracking-[-0.015em] text-text-primary">
                {app.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-text-secondary text-pretty">{app.body}</p>
              <span className="mt-7 block h-[2px] w-8 bg-border transition-all duration-300 group-hover:w-14 group-hover:bg-accent" />
            </article>
          ))}
        </div>
      </div>
      </Section>
  )
}
