import { Section } from '../layout/Section'

export function ModelVsInferenceSection() {
  return (
    <Section tone="sunken" id="model-vs-inference" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            01 — Model vs inference
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.3rem,5.4vw,3.5rem)] sm:text-[clamp(2rem,5vw,3.5rem)] lg:text-[clamp(40px,3.8vw,58px)]">
          One model. A different inference approach.
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:gap-12">
          <div className="border-t border-border pt-6">
            <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase">The base model</p>
            <p className="mt-3 max-w-[420px] text-sm leading-[1.7] text-text-secondary text-pretty sm:text-[15px]">
              An existing language model provides the learned parameters and
              generates tokens.
            </p>
          </div>
          <div className="border-t border-border pt-6">
            <p className="font-mono text-[9px] tracking-[0.2em] text-accent uppercase">The inference architecture</p>
            <p className="mt-3 max-w-[420px] text-sm leading-[1.7] text-text-secondary text-pretty sm:text-[15px]">
              AVIKRAT researches how historical context can be processed into a
              compact persistent representation and used alongside recent context
              during decoding.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <TwoPathSchematic />
          <p className="mt-8 font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase sm:text-[10px]">
            Both paths begin from the same model. The difference is the
            inference architecture.
          </p>
        </div>
      </div>
    </Section>
  )
}

function TwoPathSchematic() {
  return (
    <svg
      viewBox="0 0 1000 250"
      role="img"
      aria-label="Schematic: one shared model splits into two inference paths"
      className="h-auto w-full"
    >
      <rect x="16" y="118" width="150" height="52" rx="3" fill="none" stroke="#c7c7cc" />
      <text x="91" y="142" textAnchor="middle" fontFamily="inherit" fontSize="11" letterSpacing="2" fill="#1d1d1f">MODEL</text>
      <text x="91" y="158" textAnchor="middle" fontFamily="inherit" fontSize="7.5" letterSpacing="1.5" fill="#86868b">SAME BASE MODEL</text>

      <path d="M166 144 H190 M190 144 V126 M190 144 V182 M190 126 H208 M190 182 H208" fill="none" stroke="#c7c7cc" strokeWidth="1.5" />

      <text x="208" y="74" fontFamily="inherit" fontSize="9" letterSpacing="2" fill="#86868b">CONVENTIONAL INFERENCE</text>
      <rect x="208" y="86" width="220" height="40" rx="2" fill="none" stroke="#c7c7cc" />
      <text x="318" y="111" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#86868b">HISTORICAL CONTEXT</text>
      <LaneArrow x1={428} y1={106} x2={478} y2={106} />
      <rect x="486" y="86" width="160" height="40" rx="2" fill="none" stroke="#c7c7cc" />
      <text x="566" y="111" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#86868b">NEXT TOKEN</text>

      <text x="208" y="148" fontFamily="inherit" fontSize="9" letterSpacing="2" fill="#0071e3">AVIKRAT RESEARCH APPROACH</text>
      <rect x="208" y="160" width="190" height="44" rx="2" fill="none" stroke="rgba(0,113,227,0.4)" />
      <text x="303" y="186" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#0071e3">PROCESS HISTORY</text>
      <LaneArrow x1={398} y1={182} x2={440} y2={182} />
      <rect x="448" y="160" width="270" height="44" rx="2" fill="none" stroke="#0071e3" />
      <text x="583" y="186" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#0071e3">PERSISTENT STATE + RECENT CONTEXT</text>
      <LaneArrow x1={718} y1={182} x2={762} y2={182} />
      <rect x="770" y="160" width="170" height="44" rx="2" fill="none" stroke="#0071e3" />
      <text x="855" y="186" textAnchor="middle" fontFamily="inherit" fontSize="10" letterSpacing="1.5" fill="#0071e3">NEXT TOKEN</text>
    </svg>
  )
}

function LaneArrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke="#c7c7cc" strokeWidth="1.5" />
      <path d={`M${x2 - 6} ${y2 - 3.5} L${x2} ${y2} L${x2 - 6} ${y2 + 3.5} Z`} fill="#c7c7cc" />
    </>
  )
}
