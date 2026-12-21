import { Link } from 'react-router-dom'

export function HeroSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-20 sm:px-8 sm:pt-32 lg:px-12 lg:pt-44 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">AI inference infrastructure</p>
            <h1 className="font-display mt-7 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-balance text-text-primary">
              AI inference,
              <br />
              carried more <span className="text-accent">efficiently</span>.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-[17px] leading-[1.65] text-text-secondary">
              AVIKRAT is researching inference infrastructure that changes how
              AI systems carry context - reducing the memory and compute
              burden of long-running workloads.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-6 lg:mt-28">
          <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
            Persistent-state architecture
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
            Proof of concept · Validation in progress
          </p>
        </div>
      </div>
    </section>
  )
}
