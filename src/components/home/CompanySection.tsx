import { useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { brand } from '../../data/brand'

/**
 * An abstract origin mesh: one highlighted node on the lower left, wired out to
 * a field of others. It stands in for "built here, engineered for globally
 * relevant workloads" without a flag, a map, or a globe.
 */
function OriginMesh() {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <g stroke="rgba(96,165,250,0.28)" strokeWidth="1">
        <line x1="60" y1="238" x2="120" y2="176" />
        <line x1="60" y1="238" x2="150" y2="92" />
        <line x1="120" y1="176" x2="192" y2="150" />
        <line x1="192" y1="150" x2="262" y2="118" />
        <line x1="262" y1="118" x2="322" y2="88" />
        <line x1="150" y1="92" x2="232" y2="62" />
        <line x1="150" y1="92" x2="192" y2="150" />
        <line x1="120" y1="176" x2="300" y2="202" />
        <line x1="322" y1="88" x2="300" y2="202" />
        <line x1="300" y1="202" x2="344" y2="158" />
        <line x1="262" y1="118" x2="344" y2="158" />
      </g>

      <g fill="rgba(148,163,184,0.55)">
        <circle cx="120" cy="176" r="2.5" />
        <circle cx="192" cy="150" r="2.5" />
        <circle cx="262" cy="118" r="2.5" />
        <circle cx="322" cy="88" r="2.5" />
        <circle cx="150" cy="92" r="2.5" />
        <circle cx="232" cy="62" r="2.5" />
        <circle cx="300" cy="202" r="2.5" />
        <circle cx="344" cy="158" r="2.5" />
      </g>

      <circle cx="60" cy="238" r="13" stroke="rgba(59,130,246,0.35)" />
      <circle cx="60" cy="238" r="5" fill="#3b82f6" />
      <circle cx="60" cy="238" r="5" fill="rgba(59,130,246,0.45)" />
    </svg>
  )
}

/**
 * Section 9 — company.
 *
 * Deliberately not using SectionShell: this section wants the same 48px
 * architectural grid the hero opens with, sitting behind both the heading and
 * the visual. The Devanagari tagline is the one India reference, kept
 * typographic rather than decorative.
 */
export function CompanySection() {
  const revealRef = useRef<HTMLDivElement>(null)
  const reveal = useReveal(revealRef)

  return (
    <section
      data-theme="dark"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-navy-950 py-24 text-white md:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(96,165,250,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(96,165,250,0.05)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/[0.06] blur-[150px]"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-6 left-6 font-mono text-sm text-white/15 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-6 font-mono text-sm text-white/15 select-none"
      >
        +
      </span>

      <div className="relative mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div
          ref={revealRef}
          className={`relative grid gap-14 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-start lg:gap-16 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] ${reveal}`}
        >
          <div className="min-w-0">
            <div className="mb-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px] bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.85)]"
              />
              <p className="font-mono text-[9px] tracking-[0.25em] text-blue-400 uppercase sm:text-[10px]">
                09 <span className="text-white/25">— </span>
                <span className="text-white/55">Company</span>
              </p>
            </div>

            <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)] xl:text-[clamp(2.625rem,3vw,2.6875rem)]">
              Built in India.
              <br />
              Designed for the world's
              <br className="hidden sm:block" /> AI infrastructure.
            </h2>

            <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-slate-400 sm:text-[15px]">
              AVIKRAT is a deep-tech company researching how AI systems carry
              context, building inference infrastructure from India for globally
              relevant AI workloads.
            </p>
          </div>

          <figure className="min-w-0">
            <div className="border border-white/10 bg-white/[0.015] p-6">
              <OriginMesh />
              <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                <span>Origin — India</span>
                <span className="text-blue-300">Global workloads</span>
              </figcaption>
            </div>
          </figure>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span aria-hidden="true" className="h-2 w-2 bg-blue-500" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
            India · Global AI infrastructure
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-white/10 sm:block"
          />
          <span className="font-deva text-sm text-white/45">{brand.tagline}</span>
        </div>
      </div>
    </section>
  )
}
