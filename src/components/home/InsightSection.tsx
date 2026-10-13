const INSIGHT_STEPS = [
  {
    title: 'Historical context',
    description:
      'Long-running work creates more history than a model should need to revisit at every step.',
  },
  {
    title: 'Process once',
    description:
      'AVIKRAT turns useful information from that history into a persistent representation.',
  },
  {
    title: 'Compact state',
    description:
      'A concise state carries forward what matters without keeping the full history active.',
  },
  {
    title: 'Recent context',
    description:
      'New input is considered alongside the retained state, keeping current work in focus.',
  },
  {
    title: 'Inference',
    description:
      'The model can continue from recent context and persistent state instead of replaying everything.',
  },
]

export function InsightSection() {
  return (
    <section
      id="insight"
      className="relative w-full overflow-hidden bg-[#030812] py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-600/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-180px] top-[35%] h-[600px] w-[600px] rounded-full bg-blue-500/[0.06] blur-[160px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <h2 className="font-display text-2xl font-normal leading-[0.98] tracking-[-0.02em] text-balance sm:text-3xl lg:text-[clamp(38px,4.6vw,56px)]">
            Carry forward what matters, not the entire history.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            Process historical information into a compact persistent state, so
            inference can focus on what is happening now.
          </p>
        </header>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-6">
          {INSIGHT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className={`lg:col-span-2 ${
                index === 3
                  ? 'lg:col-start-2'
                  : index === 4
                    ? 'lg:col-start-4'
                    : ''
              } ${index === 4 ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-1rem)] lg:col-span-2 lg:max-w-none' : ''}`}
            >
              <article className="flex h-full min-h-56 flex-col rounded-xl bg-[#07111f]/95 p-6 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.8)] sm:p-7">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-semibold tracking-tight text-blue-400 sm:text-3xl"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-tight text-white sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
