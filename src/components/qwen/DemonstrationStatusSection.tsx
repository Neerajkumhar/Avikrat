import { TechSectionShell } from '../technology/TechSectionShell'
import { QWEN_SURFACE } from './qwenSurface'
import { models } from '../../data/models'

const model = models[0]

/**
 * Section 05 — status, stated plainly.
 *
 * A four-row ledger, not a badge wall. It repeats the same facts the rest of
 * the page establishes: an existing base model, an architecture under
 * research, a current stage of research and validation, and production-scale
 * validation still pending.
 */
export function DemonstrationStatusSection() {
  const rows = [
    { label: 'Base model', value: model.baseModel, tone: 'neutral' as const },
    { label: 'Architecture', value: 'AVIKRAT persistent-state research', tone: 'accent' as const },
    { label: 'Stage', value: 'Research and validation', tone: 'neutral' as const },
    { label: 'Production-scale validation', value: 'Pending', tone: 'pending' as const },
  ]

  return (
    <TechSectionShell
      id="status"
      index="05"
      label="Demonstration status"
      title="Research in progress."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      lede="A concise summary of where this demonstration stands — an existing model, an architecture under research, and validation that has not yet been completed."
      surface={{ base: QWEN_SURFACE.base, raised: QWEN_SURFACE.secondary, accent: QWEN_SURFACE.accent }}
    >
      <dl className="max-w-[760px] border-t border-white/[0.08]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-2 border-b border-white/[0.06] py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <dt className="font-mono text-[10px] tracking-[0.2em] text-[#6C7A99] uppercase">
              {row.label}
            </dt>
            <dd className="sm:text-right">
              {row.tone === 'pending' ? (
                <span className="inline-flex items-center gap-2 rounded-[1px] border border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] px-2.5 py-1">
                  <span
                    aria-hidden="true"
                    className="h-[5px] w-[5px] rounded-[1px] bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]"
                  />
                  <span className="font-mono text-[9px] tracking-[0.14em] text-[#C9B368] uppercase">
                    Pending
                  </span>
                </span>
              ) : (
                <span
                  className={`text-[15px] leading-snug ${
                    row.tone === 'accent'
                      ? 'bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text font-medium text-transparent'
                      : 'text-[#F7F8FF]'
                  }`}
                >
                  {row.value}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 max-w-[600px] font-mono text-[9px] leading-[1.8] tracking-[0.12em] text-[#5D6784] uppercase">
        No release date, deployment target, or performance figure is implied by
        this status.
      </p>
    </TechSectionShell>
  )
}
