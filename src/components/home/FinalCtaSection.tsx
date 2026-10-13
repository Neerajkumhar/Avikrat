import { useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../buttons/Button'

/**
 * Section 10 — final CTA.
 *
 * One restrained radial illuminant behind a centred headline, on the same navy
 * ground as every section above it. The two actions reuse the hero's exact
 * button treatments: the primary blue is the hero's solid button, the outlined
 * one is the hero's secondary, so the page closes with the controls it opened
 * with.
 */
export function FinalCtaSection() {
  const revealRef = useRef<HTMLDivElement>(null)
  const reveal = useReveal(revealRef)

  return (
    <section
      data-theme="dark"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-navy-950 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(59,130,246,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16),transparent_62%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-28 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div
          ref={revealRef}
          className={`mx-auto max-w-3xl text-center ${reveal}`}
        >
          <div className="mb-7 flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-blue-500/60" />
            <p className="font-mono text-[10px] tracking-[0.28em] text-blue-300 uppercase">
              10 — Work with AVIKRAT
            </p>
            <span aria-hidden="true" className="h-px w-10 bg-blue-500/60" />
          </div>

          <h2 className="font-display text-4xl leading-[1.0] font-normal tracking-[-0.03em] text-balance sm:text-6xl lg:text-[clamp(56px,7vw,88px)]">
            Build more efficient AI.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-6 text-slate-400 text-pretty sm:text-base sm:leading-7">
            Explore the architecture, evaluate the approach, and follow the work
            toward more efficient inference.
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="brand" size="lg">
              <span className="font-display uppercase tracking-[0.22em] text-xs">Discuss the Research</span>
            </Button>
            <Button to="/technology" variant="outline" size="lg">
              <span className="font-display uppercase tracking-[0.22em] text-xs">Explore the Technology</span>
            </Button>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mt-16 flex max-w-xs items-center gap-3"
          >
            <span className="h-px flex-1 bg-white/10" />
            <span className="h-1.5 w-1.5 bg-blue-500" />
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
