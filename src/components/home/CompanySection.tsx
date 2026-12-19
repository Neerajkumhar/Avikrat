import { brand } from '../../data/brand'
import { Section } from '../layout/Section'

function OriginMesh() {
  return (
    <svg viewBox="0 0 400 300" fill="none" className="h-auto w-full" aria-hidden="true">
      <g stroke="rgba(0,113,227,0.2)" strokeWidth="1">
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
      <g fill="rgba(0,113,227,0.15)">
        <circle cx="120" cy="176" r="2.5" />
        <circle cx="192" cy="150" r="2.5" />
        <circle cx="262" cy="118" r="2.5" />
        <circle cx="322" cy="88" r="2.5" />
        <circle cx="150" cy="92" r="2.5" />
        <circle cx="232" cy="62" r="2.5" />
        <circle cx="300" cy="202" r="2.5" />
        <circle cx="344" cy="158" r="2.5" />
      </g>
      <circle cx="60" cy="238" r="13" stroke="rgba(0,113,227,0.3)" />
      <circle cx="60" cy="238" r="5" fill="#0071e3" />
      <circle cx="60" cy="238" r="5" fill="rgba(0,113,227,0.4)" />
    </svg>
  )
}

export function CompanySection() {
  return (
    <Section tone="sunken" id="company" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-start lg:gap-16 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
              <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
                09 <span className="text-text-muted/50">— </span>
                <span className="text-text-secondary">Company</span>
              </p>
            </div>

            <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)] xl:text-[clamp(2.625rem,3vw,2.6875rem)]">
              Built in India.<br />
              Designed for the world's<br />
              <span className="hidden sm:block">AI infrastructure.</span>
            </h2>

            <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
              AVIKRAT is a deep-tech company researching how AI systems carry
              context, building inference infrastructure from India for
              globally relevant AI workloads.
            </p>
          </div>

          <figure className="min-w-0">
            <div className="glass-panel p-6">
              <OriginMesh />
              <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4 font-mono text-[10px] tracking-[0.2em] text-text-muted uppercase">
                <span>Origin — India</span>
                <span className="text-accent">Global workloads</span>
              </figcaption>
            </div>
          </figure>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-text-muted uppercase">India · Global AI infrastructure</span>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
          <span className="font-mono text-sm text-text-muted">{brand.tagline}</span>
        </div>
      </div>
    </Section>
  )
}
