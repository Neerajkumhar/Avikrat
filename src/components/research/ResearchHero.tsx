import { Button } from '../buttons/Button'
import { RESEARCH_SURFACE } from './researchSurface'

/**
 * Hero — "AVIKRAT / RESEARCH".
 *
 * The headline makes the page's stance explicit: the architecture itself is the
 * open question. "question" carries the electric→violet gradient so the single
 * word the page is about is the one the eye lands on. The visual on the right is
 * an original abstract schematic of the three ideas the page keeps returning to —
 * accumulated historical context, a retained persistent state, and a small recent
 * local window merging at decode time. Hairlines, mono labels, one gradient core.
 * No invented imagery and no measured outcome.
 */
export function ResearchHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: RESEARCH_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${RESEARCH_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${RESEARCH_SURFACE.accent}12 1px, transparent 1px)`,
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
              backgroundColor: RESEARCH_SURFACE.accent,
              boxShadow: `0 0 12px ${RESEARCH_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            Avikrat / Research
          </p>
        </div>

        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.6rem,7.2vw,2.1rem)] text-[#F7F8FF] sm:text-[clamp(2.8rem,7.4vw,3.6rem)] lg:text-[clamp(52px,4.2vw,64px)]">
              The architecture{' '}
              <br className="sm:hidden" />
              is the{' '}
              <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
                question
              </span>
              .
            </h1>

            <p className="mt-7 max-w-[580px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              AVIKRAT investigates whether persistent-state architectures can
              make long-context and long-running AI inference more memory- and
              cost-efficient.
            </p>

            <p className="mt-8 max-w-[560px] border-l border-[#398BFF]/50 pl-5 text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              We focus on the architecture, the measurements, and the
              limitations—not claims ahead of evidence.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="brand" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Technology
                </span>
              </Button>
              <Button to="/benchmarks" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  View Benchmarks
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <ResearchFieldDiagram />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 sm:mt-16">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px]"
              style={{ backgroundColor: RESEARCH_SURFACE.accent }}
            />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Direction · persistent state
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-white/10" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Evidence · measured, not claimed
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Abstract schematic of the research idea: accumulated historical context
 * converges on a single persistent state, a small recent local window joins it,
 * and both drive the next-token decision. Deliberately labelled as a
 * representation — it is a concept diagram, not a pipeline spec.
 */
function ResearchFieldDiagram() {
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const y = 64 + i * 18
    const len = 78 - i * 5
    const opacity = 0.5 - i * 0.05
    return { y, len, opacity }
  })

  return (
    <svg
      viewBox="0 0 480 460"
      role="img"
      aria-label="Conceptual schematic: accumulated historical context converges into a single persistent state, a small recent local context joins it, and both feed model decoding to produce the next token"
      className="mx-auto h-auto w-full max-w-[480px]"
    >
      <defs>
        <linearGradient id="rs-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="rs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* latent field */}
      <circle cx="240" cy="232" r="150" fill="none" stroke="#398BFF12" />
      <circle cx="240" cy="232" r="108" fill="none" stroke="#398BFF10" />

      <text x="40" y="26" fontSize="8" letterSpacing="2.5" fill="#6C7A99">
        HISTORICAL CONTEXT
      </text>
      <text x="440" y="26" textAnchor="end" fontSize="8" letterSpacing="2.5" fill="#6C7A99">
        RECENT LOCAL
      </text>

      {/* accumulated history — fading ticks */}
      {ticks.map((t) => (
        <line
          key={`tick-${t.y}`}
          x1="40"
          y1={t.y}
          x2={40 + t.len}
          y2={t.y}
          stroke="#7C90C4"
          strokeOpacity={t.opacity}
          strokeWidth="1.5"
        />
      ))}

      {/* convergence from history into the retained state */}
      <path
        d="M70 82 C 150 82 160 200 194 220"
        fill="none"
        stroke="#398BFF"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <path
        d="M74 134 C 150 134 168 210 196 226"
        fill="none"
        stroke="#398BFF"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <path
        d="M78 186 C 150 186 176 222 198 230"
        fill="none"
        stroke="#398BFF"
        strokeOpacity="0.2"
        strokeWidth="1.2"
      />

      {/* recent local context — a small bounded window */}
      <rect
        x="350"
        y="150"
        width="90"
        height="84"
        rx="2"
        fill="none"
        stroke="#398BFF59"
        strokeDasharray="3 3"
      />
      <line x1="362" y1="170" x2="428" y2="170" stroke="#9FB3FF" strokeWidth="1.5" />
      <line x1="362" y1="192" x2="428" y2="192" stroke="#9FB3FF" strokeWidth="1.5" />
      <line x1="362" y1="214" x2="428" y2="214" stroke="#9FB3FF" strokeWidth="1.5" />
      <path
        d="M350 192 C 320 192 306 214 288 226"
        fill="none"
        stroke="#398BFF"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />

      {/* persistent state — the retained core */}
      <circle cx="240" cy="232" r="46" fill="url(#rs-glow)" />
      <g transform="translate(240 232)">
        <rect
          x="-34"
          y="-34"
          width="68"
          height="68"
          transform="rotate(45)"
          fill="#0D1020"
          stroke="url(#rs-core)"
          strokeWidth="1.5"
        />
        <rect x="-4" y="-4" width="8" height="8" transform="rotate(45)" fill="url(#rs-core)" />
      </g>
      <text
        x="240"
        y="300"
        textAnchor="middle"
        fontSize="9"
        letterSpacing="2"
        fill="#CFD6FF"
      >
        PERSISTENT STATE
      </text>

      {/* decode path */}
      <line x1="240" y1="280" x2="240" y2="316" stroke="#398BFF80" strokeWidth="1.5" />
      <path d="M235 316 L240 324 L245 316 Z" fill="#398BFF80" />

      <rect x="150" y="326" width="180" height="38" rx="2" fill="#398BFF14" stroke="#398BFF80" />
      <text
        x="240"
        y="349"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="1.5"
        fill="#9FB3FF"
      >
        MODEL DECODING
      </text>

      <line x1="240" y1="364" x2="240" y2="392" stroke="#8657FF99" strokeWidth="1.5" />
      <path d="M235 392 L240 400 L245 392 Z" fill="#8657FF99" />

      <rect x="165" y="402" width="150" height="34" rx="2" fill="#0D1020" stroke="#8657FF99" />
      <text
        x="240"
        y="423"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="1.5"
        fill="#E8EBFF"
      >
        NEXT TOKEN
      </text>
    </svg>
  )
}
