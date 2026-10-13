import { TechSectionShell } from '../technology/TechSectionShell'
import { MODELS_SURFACE } from './modelsSurface'
import { models } from '../../data/models'

/**
 * Section 02 — the initial demonstration.
 *
 * The model column and the architecture column are literally separated:
 * Qwen3-1.7B sits as a neutral, unchanged carrier on the left while every
 * electric element lives inside the AVIKRAT research zone on the right — the
 * model does not move, the inference does. Data drives the three read-outs
 * below the figure, and the stage is research and validation, never release.
 */
export function InitialDemoSection() {
  const model = models[0]

  return (
    <TechSectionShell
      id="initial-demonstration"
      index="02"
      label="Initial demonstration"
      tone="raised"
      title="Qwen3-1.7B × AVIKRAT"
      titleClassName="lg:text-[clamp(44px,3.8vw,55px)]"
      lede="An initial demonstration exploring persistent-state inference using an existing open-weight language model."
      surface={MODELS_SURFACE}
    >
      {/* Desktop: model column beside architecture zone */}
      <div className="hidden lg:block">
        <ModelArchitectureFigure />
      </div>

      {/* Mobile & tablet: model chip above the architecture rail */}
      <div className="lg:hidden">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="font-mono text-[9px] tracking-[0.22em] text-[#6C7A99] uppercase">
            Model · unchanged
          </p>
          <div className="mx-auto mt-4 inline-flex w-full max-w-[280px] justify-center border border-[#242A40] bg-[#0D1020] px-8 py-5">
            <p className="font-mono text-[13px] tracking-[0.16em] text-[#E8EBFF] uppercase">
              {model.baseModel}
            </p>
          </div>
          <p className="mt-3 font-mono text-[8px] tracking-[0.18em] text-[#5D6784] uppercase">
            Open-weight · trained externally
          </p>

          {/* connector */}
          <div aria-hidden="true" className="mx-auto flex h-8 w-px items-end justify-center bg-white/10">
            <span className="block h-[5px] w-[5px] rotate-45 bg-[#398BFF]" />
          </div>

          <div className="border border-[#398BFF]/25 bg-[#398BFF]/[0.04] px-6 py-7 text-left">
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#9FB3FF] uppercase">
              Inference · explored — AVIKRAT research architecture
            </p>
            <ol className="mt-6 space-y-6">
              {DEMO_STEPS.map((step) => (
                <li key={step.label} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className={`mt-[5px] h-[9px] w-[9px] shrink-0 rounded-[1px] border ${
                      step.core
                        ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_14px_rgba(57,143,255,0.75)]'
                        : 'border-[#398BFF]/60 bg-[#0D1020]'
                    }`}
                  />
                  <div>
                    <p
                      className={`text-[14px] leading-snug font-medium ${
                        step.core
                          ? 'bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent'
                          : 'text-[#E8EBFF]'
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-[#5D6784] uppercase">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* The three components — data-driven, honest about stage */}
      <div className="mt-12 grid gap-6 border-t border-white/[0.06] pt-8 sm:grid-cols-3 lg:mt-14">
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Base model
          </p>
          <p className="mt-2 text-[15px] leading-snug text-[#F7F8FF]">{model.baseModel}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Inference architecture
          </p>
          <p className="mt-2 bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-[15px] leading-snug font-medium text-transparent">
            AVIKRAT — persistent-state research
          </p>
        </div>
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Current stage
          </p>
          <p className="mt-2 text-[15px] leading-snug text-[#F7F8FF]">
            Research and validation
            <span className="ml-2 inline-flex items-center gap-2 rounded-[1px] border border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] px-2 py-0.5 align-middle">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px] rounded-[1px] bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]"
              />
              <span className="font-mono text-[9px] tracking-[0.14em] text-[#C9B368] uppercase">
                Pending validation
              </span>
            </span>
          </p>
        </div>
      </div>

      <p className="mt-6 max-w-[640px] text-[13px] leading-[1.7] text-[#6C7A99]">
        AVIKRAT is an inference architecture applied to Qwen3-1.7B — it has not
        been trained as a separate language model, and this demonstration is a
        research and validation exercise, not a completed production release.
      </p>
    </TechSectionShell>
  )
}

const DEMO_STEPS = [
  { label: 'Historical context', detail: 'Enters the architecture', core: false },
  { label: 'Process history', detail: 'Compressed once', core: false },
  { label: 'Persistent state + recent context', detail: 'Retained across steps', core: true },
  { label: 'Next token', detail: 'Decoded from retained state', core: false },
] as const

function ModelArchitectureFigure() {
  return (
    <svg
      viewBox="0 0 1000 200"
      role="img"
      aria-label="Schematic: the Qwen3-1.7B model block stays unchanged on the left while AVIKRAT's research architecture on the right processes history, retains persistent state, and generates the next token"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="id-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
      </defs>

      {/* model zone — stable, muted, unchanged */}
      <text
        x="120"
        y="26"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="2"
        fill="#6C7A99"
      >
        MODEL · UNCHANGED
      </text>
      <rect x="30" y="40" width="180" height="80" rx="3" fill="#0D1020" stroke="#242A40" />
      <text
        x="120"
        y="70"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="12"
        letterSpacing="1.5"
        fill="#E8EBFF"
      >
        QWEN3-1.7B
      </text>
      <text
        x="120"
        y="90"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#8E9AB2"
      >
        OPEN-WEIGHT
      </text>
      <text
        x="120"
        y="104"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#5D6784"
      >
        TRAINED EXTERNALLY
      </text>
      <text
        x="120"
        y="150"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#5D6784"
      >
        REMAINS THE SAME
      </text>

      {/* the hand-off — model passes history to the architecture */}
      <line x1="210" y1="80" x2="278" y2="80" stroke="#398BFF59" strokeWidth="1.5" />
      <path d="M278 69 L292 80 L278 91 Z" fill="#398BFF59" />

      {/* architecture zone — explored */}
      <text
        x="645"
        y="26"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="2"
        fill="#9FB3FF"
      >
        INFERENCE · EXPLORED — AVIKRAT RESEARCH ARCHITECTURE
      </text>
      <rect
        x="280"
        y="40"
        width="690"
        height="112"
        rx="3"
        fill="#398BFF05"
        stroke="#398BFF2E"
      />

      {/* history → process → state+context → token */}
      <rect x="300" y="72" width="130" height="36" rx="2" fill="#398BFF12" stroke="#398BFF66" />
      <text
        x="365"
        y="94"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="1"
        fill="#9FB3FF"
      >
        HISTORICAL CONTEXT
      </text>
      <IdArrow x1={430} y1={90} x2={460} y2={90} />
      <rect x="462" y="72" width="118" height="36" rx="2" fill="#398BFF1F" stroke="#398BFF80" />
      <text
        x="521"
        y="94"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="1"
        fill="#9FB3FF"
      >
        PROCESS ONCE
      </text>
      <IdArrow x1={580} y1={90} x2={610} y2={90} />
      <rect x="612" y="72" width="190" height="36" rx="2" fill="#0D1020" stroke="url(#id-core)" />
      <text
        x="707"
        y="94"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="1"
        fill="#CFD6FF"
      >
        PERSISTENT STATE + RECENT CONTEXT
      </text>
      <IdArrow x1={802} y1={90} x2={832} y2={90} />
      <rect x="834" y="72" width="118" height="36" rx="2" fill="#0D1020" stroke="#8657FF99" />
      <text
        x="893"
        y="94"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="1"
        fill="#E8EBFF"
      >
        NEXT TOKEN
      </text>

      <text
        x="645"
        y="180"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#9FB3FF"
      >
        MODEL UNTOUCHED — ARCHITECTURE HANDLES CONTEXT DIFFERENTLY
      </text>
    </svg>
  )
}

function IdArrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke="#398BFF80" strokeWidth="1.5" />
      <path d={`M${x2 - 6} ${y2 - 3.5} L${x2} ${y2} L${x2 - 6} ${y2 + 3.5} Z`} fill="#398BFF80" />
    </>
  )
}