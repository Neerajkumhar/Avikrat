export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative isolate overflow-hidden bg-[#030812] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-16 h-[420px] w-[420px] rounded-full bg-blue-600/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/3 h-[520px] w-[520px] rounded-full bg-blue-500/[0.06] blur-[150px]"
      />

      <div className="relative mx-auto grid max-w-[1280px] gap-10 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-12 lg:py-28">
        <header className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px] bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]"
            />
            <p className="font-mono text-[9px] tracking-[0.25em] text-blue-400 uppercase sm:text-[10px]">
              01 — The problem
            </p>
          </div>

          <h2 className="max-w-[680px] font-display text-3xl leading-[0.98] font-normal tracking-[-0.02em] sm:text-4xl lg:text-[clamp(44px,5.2vw,64px)]">
            Long context creates
            <br />
            growing infrastructure
            <br />
            <span className="bg-gradient-to-r from-[#55A6FF] to-[#8657FF] bg-clip-text text-transparent">pressure.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
            As AI systems remember more, inference has to carry more historical
            information through computation. That creates increasing pressure
            on memory, compute and infrastructure.
          </p>
        </header>

        <figure className="mt-0 min-w-0 lg:justify-self-end">
          <img
            src="/img/problem-sticker.png"
            alt="A timeline illustrating how long context puts increasing pressure on context, memory, compute, and infrastructure."
            className="ml-auto block h-auto w-full max-w-[480px] lg:max-w-[440px] xl:max-w-[500px]"
          />
        </figure>
      </div>
    </section>
  )
}
