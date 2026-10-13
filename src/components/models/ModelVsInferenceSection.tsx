import { TechSectionShell } from '../technology/TechSectionShell'
import { MODELS_SURFACE } from './modelsSurface'

/**
 * Section 01 — the model and the inference architecture are different layers.
 *
 * Two short confirmation blocks separate the concepts, then a wide schematic
 * draws the shared model once and lets two inference paths diverge from it:
 * conventional (re-supply history each step, muted) and AVIKRAT (process once,
 * retain persistent state, electric→violet). Hardware text base, no measured
 * claims — the distinction itself is the point of the section.
 */
export function ModelVsInferenceSection() {
  return (
    <TechSectionShell
      id="model-vs-inference"
      index="01"
      label="Model vs inference"
      title="One model. A different inference approach."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,58px)]!"
      surface={MODELS_SURFACE}
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:gap-12">
        <div className="border-t border-white/[0.08] pt-6">
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            The base model
          </p>
          <p className="mt-3 max-w-[420px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
            An existing language model provides the learned parameters and
            generates tokens.
          </p>
        </div>
        <div className="border-t border-white/[0.08] pt-6">
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#9FB3FF] uppercase">
            The inference architecture
          </p>
          <p className="mt-3 max-w-[420px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
            AVIKRAT researches how historical context can be processed into a
            compact persistent representation and used alongside recent context
            during decoding.
          </p>
        </div>
      </div>

      <div className="mt-14 lg:mt-16">
        {/* Desktop: one shared model, two diverging lanes */}
        <div className="hidden lg:block">
          <TwoPathSchematic />
        </div>

        {/* Tablet & mobile: two stacked vertical rails */}
        <div className="lg:hidden">
          <div className="grid gap-10 md:grid-cols-2">
            <LaneRail
              tone="muted"
              header="Conventional inference"
              steps={[
                { label: 'Model', detail: 'Same base model' },
                { label: 'Historical context', detail: 'Re-supplied each step' },
                { label: 'Next token', detail: 'Decoded from full history' },
              ]}
            />
            <LaneRail
              tone="electric"
              header="AVIKRAT research approach"
              core="Persistent state"
              steps={[
                { label: 'Model', detail: 'Same base model' },
                { label: 'Process history', detail: 'Compressed once' },
                { label: 'Persistent state + recent context', detail: 'Retained across steps', core: true },
                { label: 'Next token', detail: 'Decoded from retained state' },
              ]}
            />
          </div>
          <p className="mt-8 font-mono text-[9px] tracking-[0.18em] text-[#5D6784] uppercase sm:text-[10px]">
            Both paths begin from the same model. The difference is the
            inference architecture.
          </p>
        </div>
      </div>
    </TechSectionShell>
  )
}

function TwoPathSchematic() {
  return (
    <svg
      viewBox="0 0 1000 250"
      role="img"
      aria-label="Schematic: one shared model splits into two inference paths — conventional inference re-supplies historical context, while the AVIKRAT research approach processes history into a retained persistent state plus recent context before the next token"
      className="h-auto w-full"
    >
      {/* shared model — the constant anchored to the left */}
      <rect
        x="16"
        y="118"
        width="150"
        height="52"
        rx="3"
        fill="#0D1020"
        stroke="#398BFF59"
      />
      <text
        x="91"
        y="142"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="11"
        letterSpacing="2"
        fill="#E8EBFF"
      >
        MODEL
      </text>
      <text
        x="91"
        y="158"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="7.5"
        letterSpacing="1.5"
        fill="#8E9AB2"
      >
        SAME BASE MODEL
      </text>

      {/* shared trunk that forks into both lanes */}
      <path
        d="M166 144 H190 M190 144 V126 M190 144 V182 M190 126 H208 M190 182 H208"
        fill="none"
        stroke="#398BFF59"
        strokeWidth="1.5"
      />

      {/* conventional lane */}
      <text
        x="208"
        y="74"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#6C7A99"
      >
        CONVENTIONAL INFERENCE
      </text>
      <rect x="208" y="86" width="220" height="40" rx="2" fill="#0A0E1C" stroke="#2A3350" />
      <text
        x="318"
        y="111"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#8E9AB2"
      >
        HISTORICAL CONTEXT
      </text>
      <LaneArrow x1={428} y1={106} x2={478} y2={106} color="#3A4460" />
      <rect x="486" y="86" width="160" height="40" rx="2" fill="#0A0E1C" stroke="#2A3350" />
      <text
        x="566"
        y="111"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#8E9AB2"
      >
        NEXT TOKEN
      </text>
      <text
        x="318"
        y="140"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#5D6784"
      >
        CONTEXT RE-SUPPLIED EACH STEP
      </text>

      {/* AVIKRAT research lane */}
      <text
        x="208"
        y="148"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#9FB3FF"
      >
        AVIKRAT RESEARCH APPROACH
      </text>
      <rect x="208" y="160" width="190" height="44" rx="2" fill="#398BFF1F" stroke="#398BFF80" />
      <text
        x="303"
        y="186"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#B6C2FF"
      >
        PROCESS HISTORY
      </text>
      <LaneArrow x1={398} y1={182} x2={440} y2={182} color="#398BFF80" />
      <rect
        x="448"
        y="160"
        width="270"
        height="44"
        rx="2"
        fill="#0D1020"
        stroke="url(#mv-grad)"
      />
      <text
        x="583"
        y="186"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#CFD6FF"
      >
        PERSISTENT STATE + RECENT CONTEXT
      </text>
      <LaneArrow x1={718} y1={182} x2={762} y2={182} color="#8657FF80" />
      <rect
        x="770"
        y="160"
        width="170"
        height="44"
        rx="2"
        fill="#0D1020"
        stroke="#8657FF99"
      />
      <text
        x="855"
        y="186"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#E8EBFF"
      >
        NEXT TOKEN
      </text>
      <text
        x="583"
        y="222"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#9FB3FF"
      >
        HISTORY COMPRESSED ONCE · STATE RETAINED
      </text>

      <defs>
        <linearGradient id="mv-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function LaneArrow({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  color: string
}) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke={color} strokeWidth="1.5" />
      <path d={`M${x2 - 6} ${y2 - 3.5} L${x2} ${y2} L${x2 - 6} ${y2 + 3.5} Z`} fill={color} />
    </>
  )
}

function LaneRail({
  tone,
  header,
  steps,
  core,
}: {
  tone: 'muted' | 'electric'
  header: string
  steps: { label: string; detail: string; core?: boolean }[]
  core?: string
}) {
  const electric = tone === 'electric'
  return (
    <div className="border-t border-white/[0.06] pt-6">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`h-[3px] w-[3px] ${electric ? 'bg-[#398BFF] shadow-[0_0_8px_rgba(57,143,255,0.9)]' : 'bg-[#3A4460]'}`}
        />
        <p
          className={`font-mono text-[9px] tracking-[0.22em] uppercase sm:text-[10px] ${electric ? 'text-[#9FB3FF]' : 'text-[#67728C]'}`}
        >
          {header}
        </p>
      </div>

      <ol className="mt-6 space-y-6">
        {steps.map((step) => {
          const isCore = electric && core && step.label === core
          return (
            <li key={step.label} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-[3px] -left-5 h-[9px] w-[9px] rounded-[1px] border ${
                  isCore
                    ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_14px_rgba(57,143,255,0.75)]'
                    : electric
                      ? 'border-[#398BFF]/60 bg-[#0D1020]'
                      : 'border-[#2A3350] bg-[#0A0E1C]'
                }`}
              />
              <div className="pl-6">
                <p
                  className={`text-[15px] leading-snug font-medium ${
                    isCore
                      ? 'bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent'
                      : electric
                        ? 'text-[#E8EBFF]'
                        : 'text-[#9AA5BC]'
                  }`}
                >
                  {step.label}
                </p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-[#5D6784] uppercase">
                  {step.detail}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}