import { Button } from '../buttons/Button'
import { MODELS_SURFACE } from './modelsSurface'

/**
 * Hero — the Models page states the thesis before showing the model.
 *
 * Two-column editorial composition: the Isometra headline holds the left,
 * and a schematic floats beside it whose single premise is "the model is the
 * constant". A neutral model block anchors the top; one muted path (familiar
 * inference) drifts left while an electric path (process history → persistent
 * state → next token) drifts right — the architecture is what changes.
 */
export function ModelsHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: MODELS_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${MODELS_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${MODELS_SURFACE.accent}12 1px, transparent 1px)`,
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
              backgroundColor: MODELS_SURFACE.accent,
              boxShadow: `0 0 12px ${MODELS_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / Models
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.6rem,6vw,2.5rem)] text-[#F7F8FF] sm:text-[clamp(2.5rem,6.2vw,3.25rem)] lg:text-[clamp(48px,5vw,70px)]">
              The model stays.
              <br />
              <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
                The inference
                <br />
                changes.
              </span>
            </h1>

            <p className="mt-7 max-w-[620px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:mt-8 sm:text-[15px]">
              AVIKRAT explores a different approach to inference: working with
              existing language models while rethinking how historical context
              is processed and retained across long-running workloads.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="brand" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Architecture
                </span>
              </Button>
              <Button to="/benchmarks" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  View Benchmarks
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pt-2">
            <ModelStabilitySchematic />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 sm:mt-16">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px]"
              style={{ backgroundColor: MODELS_SURFACE.accent }}
            />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Inference architecture — research series
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-white/10" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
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
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="mo-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* the constant — one model, untouched by inference choice */}
      <text
        x="220"
        y="24"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#6C7A99"
      >
        MODEL · THE CONSTANT
      </text>
      <rect
        x="150"
        y="36"
        width="140"
        height="38"
        rx="3"
        fill="#0D1020"
        stroke="#242A40"
      />
      <text
        x="220"
        y="57"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="11"
        letterSpacing="2"
        fill="#E8EBFF"
      >
        LANGUAGE MODEL
      </text>
      <text
        x="220"
        y="70"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="7.5"
        letterSpacing="1.5"
        fill="#5D6784"
      >
        UNCHANGED BY INFERENCE
      </text>

      {/* the fork — familiar path left, explored path right */}
      <line x1="196" y1="74" x2="112" y2="128" stroke="#2A3350" strokeWidth="1.5" />
      <line x1="244" y1="74" x2="328" y2="128" stroke="#398BFF80" strokeWidth="1.5" />

      {/* conventional lane — muted, re-reads history every time */}
      <text
        x="86"
        y="122"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#6C7A99"
      >
        CONVENTIONAL
      </text>
      {[146, 178, 210].map((y) => (
        <rect
          key={y}
          x="70"
          y={y}
          width="84"
          height="16"
          rx="2"
          fill="#0A0E1C"
          stroke="#2A3350"
        />
      ))}
      <line x1="112" y1="162" x2="112" y2="178" stroke="#2A3350" strokeWidth="1" />
      <line x1="112" y1="194" x2="112" y2="210" stroke="#2A3350" strokeWidth="1" />
      <text
        x="112"
        y="244"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8.5"
        letterSpacing="1.5"
        fill="#5D6784"
      >
        RE-READS HISTORY→NEXT TOKEN
      </text>

      {/* explored lane — process once, retain state */}
      <text
        x="342"
        y="122"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#9FB3FF"
      >
        AVIKRAT
      </text>

      <rect
        x="290"
        y="138"
        width="104"
        height="16"
        rx="2"
        fill="#398BFF1F"
        stroke="#398BFF80"
      />
      <text
        x="342"
        y="149"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#B6C2FF"
      >
        PROCESS HISTORY
      </text>
      <line x1="342" y1="154" x2="342" y2="178" stroke="#398BFF66" strokeWidth="1" />

      {/* persistent state — the compact, glowing core */}
      <circle cx="342" cy="214" r="44" fill="url(#mo-glow)" />
      <circle cx="342" cy="214" r="24" fill="url(#mo-core)" />
      <circle
        cx="342"
        cy="214"
        r="29"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      <text
        x="342"
        y="256"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8.5"
        letterSpacing="1.5"
        fill="#9FB3FF"
      >
        PERSISTENT STATE
      </text>

      <line x1="342" y1="268" x2="342" y2="292" stroke="#398BFF66" strokeWidth="1" />
      <rect
        x="300"
        y="292"
        width="84"
        height="16"
        rx="2"
        fill="#0D1020"
        stroke="#8657FF99"
      />
      <text
        x="342"
        y="303"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8"
        letterSpacing="1.5"
        fill="#CFD6FF"
      >
        NEXT TOKEN
      </text>

      {/* stability + exploration notes */}
      <text
        x="220"
        y="336"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="8.5"
        letterSpacing="2"
        fill="#5D6784"
      >
        MODEL: STABLE — INFERENCE: EXPLORED
      </text>
    </svg>
  )
}