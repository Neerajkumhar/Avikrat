import { useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { COMPANY_SURFACE } from './companySurface'

const STATEMENTS = [
  {
    key: 'mission',
    label: 'Mission',
    statement: 'Investigate more efficient ways to carry information through AI inference.',
  },
  {
    key: 'vision',
    label: 'Long-term vision',
    statement: 'Make inference efficiency an architectural question.',
  },
]

/**
 * Mission & Vision.
 *
 * Unnumbered — it is a statement of intent, not a step in the sequence. Two
 * statements on a single illuminated band: a restrained electric-to-violet
 * glow behind the type, aligned with the brand's midnight lighting.
 */
export function MissionVisionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reveal = useReveal(ref)

  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-t border-b border-white/[0.06] text-white"
      style={{ backgroundColor: COMPANY_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${COMPANY_SURFACE.accent}14 1px, transparent 1px), linear-gradient(to bottom, ${COMPANY_SURFACE.accent}14 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(57,143,255,0.16),transparent_60%),radial-gradient(ellipse_at_80%_70%,rgba(134,87,255,0.14),transparent_62%)]"
      />

      <div
        ref={ref}
        className={`relative z-10 mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 ${reveal}`}
      >
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {STATEMENTS.map((item) => (
            <div key={item.key}>
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#9BB1FF] uppercase">
                {item.label}
              </p>
              <p className="mt-6 max-w-[520px] font-display text-[clamp(1.4rem,3.4vw,2.15rem)] leading-[1.25] tracking-[-0.015em] text-[#F7F8FF] text-pretty">
                {item.statement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
