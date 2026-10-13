import { Button } from '../buttons/Button'
import { QWEN_SURFACE } from './qwenSurface'

/**
 * Hero — "Model Demonstration / 001".
 *
 * The headline names both halves of the system and stacks them, so the base
 * model (neutral) and the architecture (gradient) are legible as separate
 * things at a glance. The schematic on the right is the pipeline the rest of
 * the page unwinds: a neutral model feeding an explored inference path that
 * processes history once and retains a compact state across decoding steps.
 * No invented imagery — hairlines, mono labels, one blue→violet core.
 */
export function QwenHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: QWEN_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${QWEN_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${QWEN_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(57,143,255,0.14),rgba(134,87,255,0.07)_55%,transparent_72%)] sm:-right-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[5px] w-[5px]"
            style={{
              backgroundColor: QWEN_SURFACE.accent,
              boxShadow: `0 0 12px ${QWEN_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            Model demonstration / 001
          </p>
        </div>

        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-7">
            <h1 className="font-display font-normal leading-[1.02] tracking-[-0.02em] text-[clamp(2rem,9vw,2.6rem)] text-[#F7F8FF] sm:text-[clamp(2.6rem,7vw,3.4rem)] lg:text-[clamp(52px,4.6vw,68px)]">
              Qwen3-1.7B
              <br />
              <span className="text-[#5D6784]">×</span>{' '}
              <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
                AVIKRAT
              </span>
            </h1>

            <p className="mt-7 max-w-[560px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              Exploring persistent-state inference with an existing open-weight
              language model.
            </p>

            <p className="mt-5 max-w-[600px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              Qwen3-1.7B provides the base language model. AVIKRAT explores an
              alternative inference architecture for processing historical
              context and retaining state across long-running interactions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="brand" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Architecture
                </span>
              </Button>
              <Button to="/benchmarks" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  View Evaluation Framework
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ModelStatePipeline />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 sm:mt-16">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px]"
              style={{ backgroundColor: QWEN_SURFACE.accent }}
            />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Base model · open-weight
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-white/10" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Architecture · research and validation
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ModelStatePipeline() {
  return (
    <svg
      viewBox="0 0 440 400"
      role="img"
      aria-label="Schematic: the Qwen3-1.7B base model feeds an explored inference path that processes historical context into a persistent state, which combines with recent local context during model decoding to produce the next token"
      className="mx-auto h-auto w-full max-w-[440px]"
    >
      <defs>
        <linearGradient id="qw-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="qw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* base model — the constant, neutral */}
      <text
        x="220"
        y="20"
        textAnchor="middle"
        fontSize="8"
        letterSpacing="2.5"
        fill="#6C7A99"
      >
        BASE MODEL
      </text>
      <rect x="120" y="30" width="200" height="40" rx="3" fill="#0D1020" stroke="#242A40" />
      <text
        x="220"
        y="55"
        textAnchor="middle"
        fontSize="13"
        letterSpacing="1.5"
        fill="#E8EBFF"
      >
        QWEN3-1.7B
      </text>

      {/* hand-off into the explored path */}
      <line x1="220" y1="70" x2="220" y2="92" stroke="#398BFF66" strokeWidth="1.5" />
      <path d="M215 92 L220 100 L225 92 Z" fill="#398BFF66" />
      <text
        x="238"
        y="88"
        fontSize="8"
        letterSpacing="1.5"
        fill="#6C7A99"
      >
        HISTORICAL CONTEXT
      </text>

      {/* context processing */}
      <rect x="120" y="104" width="200" height="36" rx="2" fill="#398BFF14" stroke="#398BFF66" />
      <text x="220" y="126" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#9FB3FF">
        CONTEXT PROCESSING
      </text>

      <line x1="220" y1="140" x2="220" y2="158" stroke="#398BFF80" strokeWidth="1.5" />
      <path d="M215 158 L220 166 L225 158 Z" fill="#398BFF80" />

      {/* persistent state — the compact, glowing core */}
      <circle cx="220" cy="196" r="34" fill="url(#qw-glow)" />
      <rect x="120" y="178" width="200" height="36" rx="2" fill="#0D1020" stroke="url(#qw-core)" />
      <text x="220" y="200" textAnchor="middle" fontSize="10" letterSpacing="1.2" fill="#CFD6FF">
        PERSISTENT STATE
      </text>

      {/* recent local context — the side input */}
      <rect x="332" y="178" width="96" height="36" rx="2" fill="#398BFF12" stroke="#398BFF59" />
      <text x="380" y="194" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#9FB3FF">
        RECENT LOCAL
      </text>
      <text x="380" y="205" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#9FB3FF">
        CONTEXT
      </text>

      {/* both feed decoding */}
      <path d="M340 214 L340 262 L324 262" fill="none" stroke="#398BFF59" strokeWidth="1.5" />
      <path d="M330 258 L322 262 L330 266 Z" fill="#398BFF59" />
      <line x1="220" y1="214" x2="220" y2="256" stroke="#398BFF80" strokeWidth="1.5" />
      <path d="M215 256 L220 264 L225 256 Z" fill="#398BFF80" />

      {/* model decoding */}
      <rect x="120" y="266" width="200" height="36" rx="2" fill="#398BFF14" stroke="#398BFF80" />
      <text x="220" y="288" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#9FB3FF">
        MODEL DECODING
      </text>

      <line x1="220" y1="302" x2="220" y2="322" stroke="#8657FF99" strokeWidth="1.5" />
      <path d="M215 322 L220 330 L225 322 Z" fill="#8657FF99" />

      {/* next token */}
      <rect x="140" y="332" width="160" height="34" rx="2" fill="#0D1020" stroke="#8657FF99" />
      <text x="220" y="353" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#E8EBFF">
        NEXT TOKEN
      </text>

      <text
        x="220"
        y="388"
        textAnchor="middle"
        fontSize="8"
        letterSpacing="2"
        fill="#5D6784"
      >
        MODEL UNCHANGED · INFERENCE EXPLORED
      </text>
    </svg>
  )
}
