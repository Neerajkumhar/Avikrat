import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE } from './deploySurface'
import { challengePanels } from '../../data/customDeployments'

/**
 * Section 01 — the four reasons a deployment has to be designed around the
 * workload rather than installed off a shelf. Each panel names a class of
 * constraint and the questions it raises. These are discovery factors, not
 * claims that AVIKRAT has solved them.
 */
export function WorkloadChallengeSection() {
  return (
    <TechSectionShell
      id="challenge"
      index="01"
      label="The challenge"
      title={
        <>
          Inference requirements are{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            workload-specific.
          </span>
        </>
      }
      lede="No single configuration fits every system. These are the characteristics that decide what a deployment actually has to do — and each one changes the answer."
      surface={DEPLOY_SURFACE}
    >
      <div className="grid gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2">
        {challengePanels.map((panel) => (
          <article key={panel.code} className="bg-[#0D1020] p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#242A40] font-mono text-[10px] text-[#9FB3FF]"
              >
                {panel.code}
              </span>
              <span className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <h3 className="mt-5 font-display text-xl leading-[1.15] tracking-[-0.01em] text-[#F7F8FF]">
              {panel.title}
            </h3>

            <p className="mt-3 max-w-[480px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
              {panel.body}
            </p>

            <p className="mt-7 font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
              Questions this raises
            </p>
            <ul className="mt-3 space-y-2.5">
              {panel.considerations.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-[1.6] text-[#C4CBE0]">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-[5px] w-[5px] shrink-0"
                    style={{ backgroundColor: DEPLOY_SURFACE.accent }}
                  />
                  <span className="text-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </TechSectionShell>
  )
}
