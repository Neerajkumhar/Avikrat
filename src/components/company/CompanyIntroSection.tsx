import { TechSectionShell } from '../technology/TechSectionShell'
import { ContextToStateDiagram } from './ContextToStateDiagram'
import { COMPANY_SURFACE } from './companySurface'

/**
 * 01 — The company.
 *
 * The research thesis in the company's own words, on the left, beside the
 * architecture it describes. The closing line makes the evidentiary posture
 * explicit: this is a direction being evaluated, not a result being announced.
 */
export function CompanyIntroSection() {
  return (
    <TechSectionShell
      index="01"
      label="The Company"
      title="We study what happens between context and the next token."
      surface={COMPANY_SURFACE}
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-7">
          <p className="max-w-[620px] text-[15px] leading-[1.75] text-[#C4CBE0] text-pretty sm:text-base">
            Modern AI inference must manage information, memory, and computation as
            models generate outputs. These challenges become especially important
            when workloads involve extended histories or long-running interactions.
          </p>

          <p className="mt-6 max-w-[620px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
            AVIKRAT explores a persistent-state architecture that investigates
            whether useful information can be carried forward in a more compact form
            instead of repeatedly treating the entire history as active inference
            context.
          </p>

          <p className="mt-6 max-w-[620px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
            The work combines architecture research, implementation, simulation, and
            controlled evaluation. The goal is not simply to propose a different
            design, but to understand where it works, where it fails, and what the
            evidence supports.
          </p>

          <p className="mt-8 max-w-[620px] border-l border-[#398BFF]/50 pl-5 font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-[#6C7A99] uppercase">
            Research direction · under evaluation · no performance gains presented as established
          </p>
        </div>

        <div className="lg:col-span-5">
          <ContextToStateDiagram />
        </div>
      </div>
    </TechSectionShell>
  )
}
