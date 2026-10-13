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
  default: 'bg-navy-950',
  raised: 'bg-navy-900',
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
  glow = 'right',
  action,
}: SectionShellProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const headerReveal = useReveal(headerRef)
  const bodyReveal = useReveal(bodyRef)

  return (
    <section
      id={id}
      data-theme="dark"
      className={`relative isolate scroll-mt-20 overflow-hidden text-white ${
        toneClasses[tone]
      } ${rule ? 'border-t border-white/[0.06]' : ''}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      {glow === 'left' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-16 h-[460px] w-[460px] rounded-full bg-blue-600/[0.07] blur-[140px]"
        />
      ) : null}
      {glow === 'right' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-blue-500/[0.06] blur-[150px]"
        />
      ) : null}

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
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
                  <span
                    aria-hidden="true"
                    className="h-[5px] w-[5px] bg-[#286BFF] shadow-[0_0_12px_rgba(40,107,255,0.85)]"
                  />
                  <p className="font-mono text-[9px] tracking-[0.25em] text-blue-400 uppercase sm:text-[10px]">
                    {index ? <span>{index}</span> : null}
                    {index && label ? <span className="text-white/25"> / </span> : null}
                    {label ? <span className="text-white/55">{label}</span> : null}
                  </p>
                </div>
              ) : null}

              <h2
                className={`font-display font-normal tracking-[-0.02em] text-balance ${
                  split
                    ? 'text-3xl leading-[1.00] sm:text-4xl lg:text-5xl'
                    : 'text-2xl leading-[0.98] sm:text-3xl lg:text-[clamp(40px,4.8vw,60px)]'
                }`}
              >
                {title}
              </h2>

              {lede ? (
                <p
                  className={`mt-6 text-sm leading-6 text-slate-400 text-pretty sm:text-base sm:leading-7 ${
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
