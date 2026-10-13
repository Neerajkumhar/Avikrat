import { useRef, type ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../buttons/Button'

interface TechCtaBrandProps {
  eyebrowTitle: string
  title: ReactNode
  lede: string
  primary: { to: string; label: string }
  secondary: { to: string; label: string }
  /** Page palette — defaults to the Technology page's midnight tokens. */
  surface?: { base: string; accent: string }
  /** Headline size classes — override for wider headlines that need a smaller cap. */
  titleClassName?: string
}

/**
 * The close for the Technology-family pages (Technology, Benchmarks, …).
 *
 * One restrained radial illuminant (electric → violet) behind a centred
 * Isometra headline on the same midnight ground as the page above it. Two
 * actions route to existing pages. Visual identical across pages; only the
 * headline, copy, and targets change.
 */
export function TechCtaBrand({
  eyebrowTitle,
  title,
  lede,
  primary,
  secondary,
  surface = { base: '#050711', accent: '#286BFF' },
  titleClassName = 'text-3xl sm:text-5xl lg:text-[clamp(48px,6vw,76px)]',
}: TechCtaBrandProps) {
  const revealRef = useRef<HTMLDivElement>(null)
  const reveal = useReveal(revealRef)

  const { base, accent } = surface

  return (
    <section
      data-theme="dark"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] text-white"
      style={{ backgroundColor: base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${accent}0D 1px, transparent 1px), linear-gradient(to bottom, ${accent}0D 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(134,87,255,0.16),rgba(134,87,255,0.05)_52%,transparent_68%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div ref={revealRef} className={`mx-auto max-w-3xl text-center ${reveal}`}>
          <div className="mb-7 flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-10" style={{ backgroundColor: `${accent}80` }} />
            <p className="font-mono text-[10px] tracking-[0.28em] text-[#9BB1FF] uppercase">
              {eyebrowTitle}
            </p>
            <span aria-hidden="true" className="h-px w-10" style={{ backgroundColor: `${accent}80` }} />
          </div>

          <h2 className={`font-display leading-[1.06] font-normal tracking-[-0.02em] ${titleClassName}`}>
            {title}
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
            {lede}
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Button to={primary.to} variant="brand" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">
                {primary.label}
              </span>
            </Button>
            <Button to={secondary.to} variant="outline" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">
                {secondary.label}
              </span>
            </Button>
          </div>

          <div aria-hidden="true" className="mx-auto mt-16 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-white/10" />
            <span
              className="h-[5px] w-[5px] rotate-45"
              style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}B3` }}
            />
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  )
}