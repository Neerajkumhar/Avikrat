import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE, FLOW_PULSE } from './deploySurface'
import { engagementStages } from '../../data/customDeployments'

/**
 * Section 02 — the proposed engagement framework.
 *
 * Five stages on a single vertical rail, so the sequence reads as one path from
 * the workload to a decision rather than a menu of services. Presented as a
 * framework under proposal: it outlines how an engagement would run, and it can
 * legitimately end in "do not deploy".
 */
export function EngagementModelSection() {
  return (
    <TechSectionShell
      id="engagement"
      index="02"
      label="Engagement model"
      title={
        <>
          Start with the workload.{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            Validate before scaling.
          </span>
        </>
      }
      lede="A proposed framework for how an engagement would run — beginning with the system as it is, and ending in a decision that the evidence has to support."
      tone="raised"
      surface={DEPLOY_SURFACE}
    >
      <ol className="relative">
        {engagementStages.map((stage, i) => {
          const last = i === engagementStages.length - 1
          return (
            <li key={stage.index} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7">
              <div className="relative flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#398BFF59] bg-[#398BFF0F] font-mono text-[11px] text-[#9FB3FF]"
                >
                  {stage.index}
                </span>
                {!last ? (
                  <span className="mt-1 w-px flex-1 bg-gradient-to-b from-[#398BFF66] to-[#8657FF33]" />
                ) : null}
              </div>

              <div className={last ? 'pt-1' : 'pt-1'}>
                <h3 className="font-display text-lg leading-[1.2] tracking-[-0.01em] text-[#F7F8FF] sm:text-xl">
                  {stage.title}
                </h3>
                <p className="mt-2.5 max-w-[680px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
                  {stage.body}
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 flex items-center gap-4" aria-hidden="true">
        <span className={`h-px w-16 bg-[#398BFF4D] ${FLOW_PULSE}`} />
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          A proposed framework · not a standardized service
        </p>
      </div>
    </TechSectionShell>
  )
}
