import { Section } from '../layout/Section'

export function ProblemSection() {
  return (
    <Section tone="sunken" id="problem">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
            <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
              01 — The problem
            </p>
          </div>

          <h2 className="max-w-[680px] font-display text-3xl leading-[0.98] font-normal tracking-[-0.02em] text-text-primary sm:text-4xl lg:text-[clamp(44px,5.2vw,64px)]">
            Long context creates<br />
            growing infrastructure<br />
            <span className="text-accent">pressure.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-6 text-text-secondary sm:text-base sm:leading-7">
            As AI systems remember more, inference has to carry more historical
            information through computation. That creates increasing pressure
            on memory, compute and infrastructure.
          </p>
        </div>

        <div className="glass-panel p-8 md:p-10">
          <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-6">
            The core constraint
          </p>
          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <span className="mt-1 flex shrink-0 items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-contrast text-xs font-medium">
                •
              </span>
              <span className="text-text-secondary leading-relaxed">
                Every added token of history increases the work on every subsequent step.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 flex shrink-0 items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-contrast text-xs font-medium">
                •
              </span>
              <span className="text-text-secondary leading-relaxed">
                Memory and compute scale with context length — not just model size.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 flex shrink-0 items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-contrast text-xs font-medium">
                •
              </span>
              <span className="text-text-secondary leading-relaxed">
                Long-running AI workloads become expensive to operate at scale.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
