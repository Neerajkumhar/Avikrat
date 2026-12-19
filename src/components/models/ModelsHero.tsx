import { Button } from '../buttons/Button'

export function ModelsHero() {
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
            AVIKRAT / Models
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.6rem,6vw,2.5rem)] text-text-primary sm:text-[clamp(2.5rem,6.2vw,3.25rem)] lg:text-[clamp(48px,5vw,70px)]">
              The model stays.<br />
              <span className="text-accent">The inference<br />changes.</span>
            </h1>

            <p className="mt-7 max-w-[620px] text-sm leading-[1.7] text-text-secondary text-pretty sm:mt-8 sm:text-[15px]">
              AVIKRAT explores a different approach to inference: working with
              existing language models while rethinking how historical context
              is processed and retained across long-running workloads.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="glass" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Architecture
                </span>
              </Button>
              <Button to="/benchmarks" variant="glass" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  View Benchmarks
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pt-2 glass-panel p-8">
            <ModelStabilitySchematic />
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
              Model unchanged · Inference reconsidered
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ModelStabilitySchematic() {
  return (
    <svg
      viewBox="0 0 440 360"
      role="img"
      aria-label="Schematic: a neutral language model anchors the top; a muted conventional path drifts left while an explored AVIKRAT path processes history into persistent state and continues to the next token"
      className="h-auto w-full max-w-[520px]"
    >
      <defs>
        <linearGradient id="mo-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071e3" />
          <stop offset="100%" stopColor="#0071e3" />
        </linearGradient>
        <radialGradient id="mo-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071e3" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0071e3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <text x="220" y="24" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#86868b">MODEL · THE CONSTANT</text>
      <rect x="150" y="36" width="140" height="38" rx="3" fill="none" stroke="#c7c7cc" />
      <text x="220" y="57" textAnchor="middle" fontFamily="inherit" fontSize="11" letterSpacing="2" fill="#1d1d1f">LANGUAGE MODEL</text>
      <text x="220" y="70" textAnchor="middle" fontFamily="inherit" fontSize="7.5" letterSpacing="1.5" fill="#86868b">UNCHANGED BY INFERENCE</text>

      <line x1="196" y1="74" x2="112" y2="128" stroke="#c7c7cc" strokeWidth="1.5" />
      <line x1="244" y1="74" x2="328" y2="128" stroke="rgba(0,113,227,0.4)" strokeWidth="1.5" />

      <text x="86" y="122" textAnchor="middle" fontFamily="inherit" fontSize="9" letterSpacing="2" fill="#86868b">CONVENTIONAL</text>
      {[146, 178, 210].map((y) => (
        <rect key={y} x="70" y={y} width="84" height="16" rx="2" fill="none" stroke="#c7c7cc" />
      ))}
      <line x1="112" y1="162" x2="112" y2="178" stroke="#c7c7cc" strokeWidth="1" />
      <line x1="112" y1="194" x2="112" y2="210" stroke="#c7c7cc" strokeWidth="1" />
      <text x="112" y="244" textAnchor="middle" fontFamily="inherit" fontSize="8.5" letterSpacing="1.5" fill="#86868b">RE-READS HISTORY→NEXT TOKEN</text>

      <text x="342" y="122" textAnchor="middle" fontFamily="inherit" fontSize="9" letterSpacing="2" fill="#0071e3">AVIKRAT</text>
      <rect x="290" y="138" width="104" height="16" rx="2" fill="none" stroke="rgba(0,113,227,0.4)" />
      <text x="342" y="149" textAnchor="middle" fontFamily="inherit" fontSize="8" letterSpacing="1.5" fill="#0071e3">PROCESS HISTORY</text>
      <line x1="342" y1="154" x2="342" y2="178" stroke="rgba(0,113,227,0.4)" strokeWidth="1" />

      <circle cx="342" cy="214" r="44" fill="url(#mo-glow)" />
      <circle cx="342" cy="214" r="24" fill="#0071e3" />
      <circle cx="342" cy="214" r="29" fill="none" stroke="rgba(0,113,227,0.3)" strokeWidth="1" />
      <text x="342" y="256" textAnchor="middle" fontFamily="inherit" fontSize="8.5" letterSpacing="1.5" fill="#0071e3">PERSISTENT STATE</text>

      <line x1="342" y1="268" x2="342" y2="292" stroke="rgba(0,113,227,0.4)" strokeWidth="1" />
      <rect x="300" y="292" width="84" height="16" rx="2" fill="none" stroke="#c7c7cc" />
      <text x="342" y="303" textAnchor="middle" fontFamily="inherit" fontSize="8" letterSpacing="1.5" fill="#0071e3">NEXT TOKEN</text>

      <text x="220" y="336" textAnchor="middle" fontFamily="inherit" fontSize="8.5" letterSpacing="2" fill="#86868b">MODEL: STABLE — INFERENCE: EXPLORED</text>
    </svg>
  )
}
