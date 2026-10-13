import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE } from './deploySurface'
import { validationRows } from '../../data/customDeployments'

/**
 * Section 05 — validation.
 *
 * A table of the dimensions any deployment is accountable to, phrased as
 * evaluation questions rather than published numbers. Every row reads
 * "Pending validation" because no results are established here; the colophon
 * below says so plainly.
 */
export function ValidationSection() {
  return (
    <TechSectionShell
      id="validation"
      index="05"
      label="Validation"
      title={
        <>
          A deployment is only useful{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            if the evidence holds.
          </span>
        </>
      }
      lede="These are the dimensions a deployment is measured against. They are stated as questions, because a number without a baseline and a method is not evidence."
      surface={DEPLOY_SURFACE}
    >
      <div className="hidden sm:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.1]">
              <th className="pb-4 font-mono text-[9px] font-normal tracking-[0.25em] text-[#6C7A99] uppercase">
                Dimension
              </th>
              <th className="pb-4 font-mono text-[9px] font-normal tracking-[0.25em] text-[#6C7A99] uppercase">
                Evaluation question
              </th>
              <th className="pb-4 text-right font-mono text-[9px] font-normal tracking-[0.25em] text-[#6C7A99] uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {validationRows.map((row) => (
              <tr key={row.dimension} className="border-b border-white/[0.06] align-top">
                <td className="py-5 pr-6 text-sm font-medium text-[#F7F8FF]">{row.dimension}</td>
                <td className="max-w-[560px] py-5 pr-6 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                  {row.question}
                </td>
                <td className="py-5 text-right">
                  <PendingPill />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-6 sm:hidden">
        {validationRows.map((row) => (
          <div key={row.dimension} className="border-t border-white/[0.08] pt-5">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-medium text-[#F7F8FF]">{row.dimension}</p>
              <PendingPill />
            </div>
            <p className="mt-3 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">{row.question}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-[720px] text-sm leading-[1.75] text-[#8C95AE] text-pretty">
        No results are published here. Performance depends on the model,
        workload, implementation, hardware, and evaluation method — results would
        be reported only when supported by reproducible measurement against an
        agreed baseline.
      </p>

      <div className="mt-9">
        <Button to="/benchmarks" variant="outline" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            Explore the Benchmark Framework
          </span>
        </Button>
      </div>
    </TechSectionShell>
  )
}

function PendingPill() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-[#3A4159] px-2.5 py-1 font-mono text-[8px] tracking-[0.18em] text-[#8C95AE] uppercase">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4A5470]" />
      Pending validation
    </span>
  )
}
