export function HeroSection() {
  return (
    <section className="relative min-h-[90svh] w-full overflow-hidden bg-surface lg:min-h-[100svh]">
      <div
        className="absolute -top-[10%] -right-[10%] h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[90svh] lg:min-h-[100svh] px-5 sm:px-6 lg:px-8 pb-20 lg:pb-32">
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="h-[1px] w-12 bg-border" />
          <span className="font-mono text-xs tracking-widest text-accent uppercase">
            AI inference infrastructure
          </span>
          <span className="h-[1px] w-12 bg-border" />
        </div>

        <h1 className="font-display font-normal leading-[1.02] tracking-tight text-text-primary text-balance text-[clamp(2.5rem,6vw,4.5rem)] sm:text-[clamp(3rem,5vw,5rem)] lg:text-[clamp(3.5rem,4vw,5.5rem)]">
          AI inference,<br />
          <span className="text-text-primary">carried more efficiently</span>.
        </h1>

        <p className="mt-8 max-w-[560px] text-[17px] leading-relaxed text-text-secondary text-center sm:text-base lg:text-lg">
          AVIKRAT is researching inference infrastructure that changes how AI
          systems carry context — reducing the memory and compute burden of
          long-running workloads.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-6">
          <img
            src="/img/01-homepage-hero-diagram.png"
            alt="Diagram comparing conventional inference, which reprocesses the entire conversation history each turn, with AVIKRAT persistent state, which carries forward only a compact state."
            width={1600}
            height={1000}
            className="w-full max-w-[720px] shrink-0 opacity-90 hover:opacity-100 transition-opacity"
            loading="lazy"
            decoding="async"
          />
          <p className="mt-4 text-[11px] leading-relaxed text-text-muted text-center sm:text-[12px]">
            Conceptual comparison — proof of concept, validation in progress.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-5">
          <button className="btn-solid px-8 py-3.5 text-sm font-medium text-accent-contrast">
            Explore the technology
            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
          <button className="btn-glass px-8 py-3.5 text-sm font-medium">
            Explore the research
          </button>
        </div>
      </div>
    </section>
  )
}
