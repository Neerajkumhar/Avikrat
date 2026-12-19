import { Section } from '../layout/Section'

export function CompanyIntroSection() {
  return (
    <Section tone="sunken" id="company-intro" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            01 — The Company
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          We study what happens between context and the next token.
        </h2>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-7">
            <p className="max-w-[620px] text-[15px] leading-[1.75] text-text-secondary text-pretty sm:text-base">
              Modern AI inference must manage information, memory, and computation as
              models generate outputs. These challenges become especially important
              when workloads involve extended histories or long-running interactions.
            </p>

            <p className="mt-6 max-w-[620px] text-sm leading-[1.75] text-text-secondary text-pretty sm:text-[15px]">
              AVIKRAT explores a persistent-state architecture that investigates
              whether useful information can be carried forward in a more compact form
              instead of repeatedly treating the entire history as active inference
              context.
            </p>

            <p className="mt-6 max-w-[620px] text-sm leading-[1.75] text-text-secondary text-pretty sm:text-[15px]">
              The work combines architecture research, implementation, simulation, and
              controlled evaluation. The goal is not simply to propose a different
              design, but to understand where it works, where it fails, and what the
              evidence supports.
            </p>

            <p className="mt-8 max-w-[620px] border-l border-accent/50 pl-5 font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-text-muted uppercase">
              Research direction · under evaluation · no performance gains presented as established
            </p>
          </div>

          <div className="lg:col-span-5 glass-panel p-8">
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-4">
              Context → State
            </p>
            <p className="text-text-secondary leading-relaxed">
              Historical information is processed into a compact persistent state,
              carried forward, and used alongside recent context during decoding —
              instead of replaying the full history at every step.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
