import { useRef, type ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface SectionShellProps {
  children: ReactNode
  /** Anchor id, e.g. "benchmarks". */
  id?: string
  /** Two-digit editorial index, e.g. "05". Omit for unnumbered sections. */
  index?: string
  /** Short mono label, e.g. "Benchmarks". */
  label?: string
  title: ReactNode
  lede?: string
  /** Renders the heading and content side by side on wide viewports. */
  split?: boolean
  /** Decorative top hairline. Off when the previous section already closes. */
  rule?: boolean
  tone?: 'default' | 'raised'
  /** Where the restrained blue atmospheric glow sits. */
  glow?: 'none' | 'left' | 'right'
  /** Optional action (e.g. a text link) rendered beneath the lede. */
  action?: ReactNode
}

const toneClasses = {
  default: 'bg-white',
  raised: 'bg-[#F5F5F7]',
} as const

/**
 * The dark editorial rhythm shared by every homepage section beneath the hero.
 *
 * It carries the same architecture as the three dark sections above it (the
 * problem, insight and technology bands): a faint blue grid, one quiet glow,
 * a 1280px content column, and an index/label/title/lede block in the upper
 * left. The whole shell is one full-bleed element so section backgrounds and
 * their hairlines meet edge to edge while the content stays inside the grid.
 */
export function SectionShell({
  children,
  id,
  index,
  label,
  title,
  lede,
  split = false,
  rule = true,
  tone = 'default',
  glow: _glow = 'right',
  action,
}: SectionShellProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const headerReveal = useReveal(headerRef)
  const bodyReveal = useReveal(bodyRef)

  return (
    <section
      id={id}
     
      className={`relative isolate scroll-mt-20 overflow-hidden text-text-primary ${
        toneClasses[tone]
      } ${rule ? 'border-t border-border' : ''}`}
    >

      ) : null}

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:py-28">
        <div className={split ? 'grid gap-12 lg:grid-cols-12 lg:gap-16' : undefined}>
          <div
            ref={headerRef}
            className={`${headerReveal} ${
              split ? 'lg:col-span-5' : 'max-w-3xl'
            }`}
          >
            <header>
              {index || label ? (
                <div className="mb-6 flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-6 bg-accent" />
                  <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                    {index ? <span>{index}</span> : null}
                    {index && label ? <span className="text-text-muted"> - </span> : null}
                    {label ? <span>{label}</span> : null}
                  </p>
                </div>
              ) : null}

              <h2
                className={`font-display font-semibold tracking-[-0.028em] text-balance ${
                  split
                    ? 'text-3xl leading-[1.05] sm:text-4xl lg:text-[3.25rem]'
                    : 'text-[2rem] leading-[1.05] sm:text-4xl lg:text-[clamp(38px,3.6vw,54px)]'
                }`}
              >
                {title}
              </h2>

              {lede ? (
                <p
                  className={`mt-6 text-[16px] leading-[1.7] text-text-secondary text-pretty sm:text-[17px] ${
                    split ? 'max-w-md' : 'max-w-2xl'
                  }`}
                >
                  {lede}
                </p>
              ) : null}

              {action ? <div className="mt-8">{action}</div> : null}
            </header>
          </div>

          <div
            ref={bodyRef}
            className={`${bodyReveal} ${split ? 'lg:col-span-7' : 'mt-12 lg:mt-16'}`}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
