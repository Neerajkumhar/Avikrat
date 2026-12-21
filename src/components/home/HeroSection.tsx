import { Link } from 'react-router-dom'
import { HeroDiagram } from './HeroDiagram'

export function HeroSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-20 pb-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-36 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">AI inference infrastructure</p>
            <h1 className="font-display mt-7 text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance text-text-primary">
              AI inference,
              <br />
              carried more <span className="text-accent">efficiently</span>.
            </h1>
            <p className="mt-7 max-w-md text-[17px] leading-[1.65] text-text-secondary">
              AVIKRAT is researching inference infrastructure that changes how
              AI systems carry context - reducing the memory and compute
              burden of long-running workloads.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/technology"
                className="btn-solid inline-flex min-h-12 items-center gap-2 px-7 text-[15px] font-medium"
              >
                Explore the technology
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/research"
                className="inline-flex min-h-12 items-center rounded-full border border-border-strong bg-white px-7 text-[15px] font-medium text-text-primary transition-colors hover:border-text-primary"
              >
                Explore the research
              </Link>
            </div>
            <p className="mt-10 font-mono text-[11px] leading-[1.7] tracking-[0.14em] text-text-muted uppercase">
              Persistent-state architecture
              <span aria-hidden="true" className="mx-3 text-border-strong">
                /
              </span>
              Proof of concept · Validation in progress
            </p>
          </div>

          <HeroDiagram />
        </div>
      </div>
    </section>
  )
}
