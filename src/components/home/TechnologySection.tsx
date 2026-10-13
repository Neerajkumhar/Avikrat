const PIPELINE = [
  {
    index: '01',
    title: 'Global context',
    body: 'Historical information enters the system.',
  },
  {
    index: '02',
    title: 'Process once',
    body: 'Broader context is processed without repeatedly carrying everything forward.',
  },
  {
    index: '03',
    title: 'Persistent state',
    body: 'A compact representation is retained across inference.',
    featured: true,
  },
  {
    index: '04',
    title: 'Local decode',
    body: 'Recent context interacts with the retained state.',
  },
  {
    index: '05',
    title: 'Next token',
    body: '',
  },
]

export function TechnologySection() {
  return (
    <section
      id="technology"
      className="relative isolate overflow-hidden bg-[#030812] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.2] [background-image:linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-blue-600/[0.06] blur-[150px]"
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <header className="max-w-[820px]">
          <div className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px] bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.85)]"
            />
            <p className="font-mono text-[9px] tracking-[0.25em] text-blue-400 uppercase sm:text-[10px]">
              03 — Technology
            </p>
          </div>

          <h2 className="max-w-full font-display text-balance font-normal leading-[1.02] tracking-[-0.02em] text-[clamp(2rem,5.5vw,2.5rem)] sm:text-[clamp(2.375rem,5.5vw,2.875rem)] lg:text-[clamp(2.75rem,3.75vw,3.625rem)]">
            Persistent state for long-running{' '}
            <span className="bg-gradient-to-r from-[#55A6FF] to-[#8657FF] bg-clip-text text-transparent">
              AI.
            </span>
          </h2>
          <p className="mt-6 max-w-[670px] text-sm leading-[1.6] text-slate-400 sm:text-[15px]">
            AVIKRAT is researching an inference architecture designed to
            separate historical information from the active local context used
            during decoding.
          </p>
        </header>

        <div className="mt-12 sm:mt-14 lg:mt-16">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-6">
            {PIPELINE.map((stage, index) => (
              <li
                key={stage.index}
                className={`min-w-0 ${
                  index === 3
                    ? 'lg:col-span-2 lg:col-start-2'
                    : index === 4
                      ? 'lg:col-span-2 lg:col-start-4 sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)] lg:max-w-none'
                      : 'lg:col-span-2'
                }`}
              >
                <article
                  className={`h-full min-h-[184px] px-5 py-5 sm:px-6 ${
                    stage.featured
                      ? 'bg-blue-500/[0.07]'
                      : 'bg-white/[0.015]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-3xl leading-none font-bold tracking-tight text-blue-300/70">
                      {stage.index}
                    </span>
                    {stage.featured ? (
                      <span className="font-mono text-[8px] tracking-[0.16em] text-blue-300/75 uppercase">
                        Core
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-7 text-xs font-semibold tracking-[0.1em] text-white uppercase">
                    {stage.title}
                  </h3>
                  <p className="mt-2 max-w-[34ch] text-[13px] leading-5 text-slate-400">
                    {stage.body ||
                      'The model produces the next token from the updated state.'}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  )
}
