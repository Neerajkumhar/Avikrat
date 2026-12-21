import { useRef, type ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface TechSectionShellProps {
  id?: string
  index: string
  label: string
  title: ReactNode
  lede?: string
  children: ReactNode
  tone?: 'default' | 'raised'
  split?: boolean
  titleClassName?: string
  /**
   * Page palette. Defaults to the Technology page's midnight tokens; pages
   * with their own ground (e.g. Benchmarks) pass their surface + accent.
   */
  surface?: {
    base: string
    raised: string
    accent: string
  }
}

/**
 * Shared section chrome for the Technology page.
 *
 * Every section sits on the same midnight brand ground (`--brand-bg-primary`),
 * with an optional raised `--brand-bg-secondary` band for rhythm. The pattern
 * mirrors the homepage's SectionShell — mono index eyebrow, Isometra headline,
 * lede — but tuned to the page's darker, marker-drawing aesthetic.
 */
export function TechSectionShell({
  id,
  index,
  label,
  title,
  lede,
  children,
  tone = 'default',
  split = false,
  titleClassName = '',
  surface = { base: '#050711', raised: '#0A0D1B', accent: '#0071E3' },
}: TechSectionShellProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const headerReveal = useReveal(headerRef)
  const bodyReveal = useReveal(bodyRef)

  const { base, raised, accent } = surface

  return (
    <section
      id={id}
      className={`relative isolate scroll-mt-20 overflow-hidden border-t border-border text-text-primary`}
      style={{ backgroundColor: tone === 'raised' ? raised : base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${accent}14 1px, transparent 1px), linear-gradient(to bottom, ${accent}14 1px, transparent 1px)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div ref={headerRef} className={`${split ? 'lg:max-w-[540px]' : 'max-w-[880px]'} ${headerReveal}`}>
          <div className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px]"
              style={{
                backgroundColor: accent,
                boxShadow: `0 0 12px ${accent}80`,
              }}
            />
            <p className="font-mono text-[9px] tracking-[0.25em] text-[#6E6E73] uppercase sm:text-[10px]">
              {index} — {label}
            </p>
          </div>

          <h2
            className={`font-display text-balance font-normal leading-[1.02] tracking-[-0.02em] text-[clamp(1.5rem,4.6vw,4rem)] text-text-primary ${titleClassName}`}
          >
            {title}
          </h2>

          {lede ? (
            <p className="mt-6 max-w-[620px] text-sm leading-[1.7] text-[#A5ADC4] text-pretty sm:text-[15px]">
              {lede}
            </p>
          ) : null}
        </div>

        <div ref={bodyRef} className={`mt-12 sm:mt-14 lg:mt-16 ${bodyReveal}`}>
          {children}
        </div>
      </div>
    </section>
  )
}