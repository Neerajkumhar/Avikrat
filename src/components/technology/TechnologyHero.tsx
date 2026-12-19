export function TechnologyHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-surface">
      <div
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(0,113,227,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,113,227,0.05)_1px,transparent_1px)] [background-size:72px_72px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-blue-500/10 blur-[160px] sm:-right-40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            AVIKRAT / Technology
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="font-display font-normal leading-[1.02] tracking-[-0.02em] text-[clamp(1.5rem,5.6vw,2.5rem)] text-text-primary sm:text-[clamp(2.5rem,6vw,3.375rem)] lg:text-[clamp(46px,4.1vw,58px)]">
              Persistent state for long-running{' '}
              <span className="text-accent">AI.</span>
            </h1>

            <p className="mt-7 max-w-[620px] text-sm leading-[1.7] text-text-secondary text-pretty sm:mt-8 sm:text-[15px]">
              AVIKRAT is researching an inference architecture designed to
              separate historical information from the active local context
              used during decoding.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pt-2 glass-panel p-8">
            <HeroStateRail />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 sm:mt-16">
          <div className="flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-accent" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-text-muted uppercase sm:text-[9px]">
              Inference architecture — research series
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-border" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-text-muted uppercase sm:text-[9px]">
              Persistent state · Local decode
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroStateRail() {
  return (
    <svg
      viewBox="0 0 440 300"
      role="img"
      aria-label="Schematic: historical context is processed once into a compact persistent state, then decoded with recent local context"
      className="h-auto w-full max-w-[520px]"
    >
      <defs>
        <linearGradient id="hs-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071e3" />
          <stop offset="100%" stopColor="#0071e3" />
        </linearGradient>
        <radialGradient id="hs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071e3" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0071e3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <text x="34" y="30" fontFamily="inherit" fontSize="11" letterSpacing="3" fill="#86868b">HISTORY</text>
      {[0.22, 0.14, 0.22, 0.14, 0.22, 0.14, 0.22, 0.14].map((opacity, i) => (
        <rect key={i} x="34" y={48 + i * 18} width="132" height="10" rx="2" fill="#86868b" opacity={opacity} />
      ))}

      <path d="M184 96 l14 10 -14 10" fill="none" stroke="#c7c7cc" strokeWidth="1.5" />
      <path d="M200 96 l14 10 -14 10" fill="none" stroke="#c7c7cc" strokeWidth="1.5" />
      <text x="182" y="88" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#86868b">REPEAT</text>

      <line x1="238" y1="72" x2="300" y2="136" stroke="rgba(0,113,227,0.4)" strokeWidth="1.5" />
      <line x1="238" y1="214" x2="300" y2="136" stroke="rgba(0,113,227,0.4)" strokeWidth="1.5" />
      <text x="308" y="66" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#86868b">PROCESS ONCE</text>

      <circle cx="344" cy="136" r="56" fill="url(#hs-glow)" />
      <circle cx="344" cy="136" r="30" fill="#0071e3" />
      <circle cx="344" cy="136" r="35" fill="none" stroke="rgba(0,113,227,0.3)" strokeWidth="1" />
      <text x="344" y="188" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#0071e3">PERSISTENT STATE</text>

      <rect x="332" y="226" width="56" height="8" rx="2" fill="#0071e3" opacity="0.6" />
      <text x="344" y="252" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#86868b">LOCAL CONTEXT</text>
    </svg>
  )
}
