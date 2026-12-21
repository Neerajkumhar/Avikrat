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
  surface = { base: '#FFFFFF', raised: '#F5F5F7', accent: '#0071E3' },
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

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div ref={headerRef} className={`${split ? 'lg:max-w-[540px]' : 'max-w-[880px]'} ${headerReveal}`}>
          <div className="mb-7 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[2px] w-6"
              style={{ backgroundColor: accent }}
            />
            <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
              {index} - {label}
            </p>
          </div>

          <h2
            className={`font-display text-balance font-normal leading-[1.04] font-semibold tracking-[-0.028em] text-[clamp(2rem,4.6vw,3.5rem)] text-text-primary ${titleClassName}`}
          >
            {title}
          </h2>

          {lede ? (
            <p className="mt-6 max-w-[640px] text-[16px] leading-[1.7] text-text-secondary text-pretty sm:text-[17px]">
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