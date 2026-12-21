import { Link } from 'react-router-dom'

export function HeroSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-20 pb-16 sm:px-8 sm:pt-28 lg:px-12 lg:pt-36 lg:pb-24">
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

        <figure className="mt-16 lg:mt-20">
          <div className="rounded-[28px] border border-border bg-[#F5F5F7] p-4 sm:p-8 lg:p-12">
            <img
              src="/img/01-homepage-hero-diagram.svg"
              alt="Diagram comparing conventional inference, which reprocesses the entire conversation history each turn, with AVIKRAT persistent state, which carries forward only a compact state."
              width={1600}
              height={1000}
              className="mx-auto w-full max-w-[980px]"
              loading="eager"
              decoding="async"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-[12px] text-text-muted">
            <span>
              Fig. 01 - Conventional inference vs. persistent state.
            </span>
            <span className="font-mono tracking-[0.14em] uppercase">
              Conceptual comparison · Proof of concept · Validation in
              progress
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
