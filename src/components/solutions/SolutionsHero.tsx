import { Button } from '../buttons/Button'
import { SOLUTIONS_SURFACE, FLOW_PULSE } from './solutionsSurface'

/**
 * Hero — "Research application areas / 01".
 *
 * The headline states the whole thesis in one line: this is inference
 * infrastructure for workloads that do not stay small. It spans the full
 * measure (the sentence is long) and the page then splits into copy + the
 * context-stream instrument, so the first thing a visitor sees is the shape of
 * the problem — a long stream of context compressed once into a compact
 * persistent state — before any prose.
 */
export function SolutionsHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: SOLUTIONS_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${SOLUTIONS_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${SOLUTIONS_SURFACE.accent}12 1px, transparent 1px)`,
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
              backgroundColor: SOLUTIONS_SURFACE.accent,
              boxShadow: `0 0 12px ${SOLUTIONS_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            Research application areas / 01
          </p>
        </div>

        <h1 className="mt-8 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.9rem,8.4vw,2.7rem)] text-[#F7F8FF] text-balance sm:text-[clamp(2.4rem,6.4vw,3.6rem)] lg:text-[clamp(46px,4.4vw,64px)]">
          Inference infrastructure for workloads that don't{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            stay small.
          </span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              Long-running AI systems can accumulate context, memory demands, and
              inference costs as they operate.
            </p>

            <p className="mt-5 max-w-[600px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              AVIKRAT investigates a persistent-state architecture designed to
              explore a more efficient way to carry information forward —
              processing historical context once, then relying on a compact state
              plus a local recent window.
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

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px]"
                style={{ backgroundColor: SOLUTIONS_SURFACE.accent }}
              />
              <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
                A research direction · not measured results
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContextStreamInstrument />
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * The hero instrument: a long context stream, processed once, carried forward
 * as a compact persistent state alongside a bounded recent-context window, and
 * finally admitted into a controlled inference window. The connector lines
 * carry the site's single motion primitive (the flow pulse) to say "state moves
 * this way" — never to decorate.
 */
function ContextStreamInstrument() {
  const ticks = Array.from({ length: 20 })

  return (
    <svg
      viewBox="0 0 500 430"
      role="img"
      aria-label="Instrument: a long stream of historical context is processed once into a compact persistent state. That state combines with a bounded recent-context window, is admitted into a controlled inference window, and produces the next token."
      className="mx-auto h-auto w-full max-w-[500px]"
    >
      <defs>
        <linearGradient id="sol-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="sol-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* long context stream */}
      <text x="30" y="22" fontSize="8" letterSpacing="2.5" fill="#6C7A99">
        CONTEXT STREAM
      </text>
      {ticks.map((_, i) => {
        const x = 30 + i * 23.2
        const o = 0.28 + (i / 19) * 0.55
        return (
          <rect
            key={i}
            x={x}
            y={40}
            width="3"
            height="16"
            rx="0.5"
            fill="#398BFF"
            opacity={o}
          />
        )
      })}
      <line x1="30" y1="66" x2="470" y2="66" stroke="#242A40" strokeWidth="1" />

      {/* stream into process-once */}
      <line
        x1="250"
        y1="74"
        x2="250"
        y2="98"
        stroke="#398BFF99"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M245 98 L250 106 L255 98 Z" fill="#398BFF99" />
      <text x="262" y="92" fontSize="8" letterSpacing="1.5" fill="#6C7A99">
        PROCESS ONCE
      </text>

      {/* process-once node */}
      <rect x="150" y="108" width="200" height="38" rx="2" fill="#398BFF14" stroke="#398BFF66" />
      <text x="250" y="132" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#9FB3FF">
        CONTEXT PROCESSED ONCE
      </text>

      <line
        x1="250"
        y1="146"
        x2="250"
        y2="170"
        stroke="#398BFF99"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M245 170 L250 178 L255 170 Z" fill="#398BFF99" />

      {/* persistent state — the compact glowing core */}
      <circle cx="250" cy="222" r="46" fill="url(#sol-glow)" />
      <polygon
        points="250,186 286,222 250,258 214,222"
        fill="#0D1020"
        stroke="url(#sol-core)"
        strokeWidth="1.5"
      />
      <text x="250" y="220" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#CFD6FF">
        PERSISTENT
      </text>
      <text x="250" y="232" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#CFD6FF">
        STATE
      </text>

      {/* recent-context window — bounded side input */}
      <rect
        x="352"
        y="200"
        width="118"
        height="44"
        rx="2"
        fill="#398BFF12"
        stroke="#398BFF59"
        strokeDasharray="4 3"
      />
      <text x="411" y="219" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#9FB3FF">
        RECENT CONTEXT
      </text>
      <text x="411" y="232" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#6C7A99">
        WINDOW
      </text>
      <line
        x1="352"
        y1="222"
        x2="288"
        y2="222"
        stroke="#398BFF59"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M296 217 L288 222 L296 227 Z" fill="#398BFF59" />

      {/* controlled inference window */}
      <line
        x1="250"
        y1="258"
        x2="250"
        y2="288"
        stroke="#398BFF99"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M245 288 L250 296 L255 288 Z" fill="#398BFF99" />
      <rect
        x="140"
        y="298"
        width="220"
        height="40"
        rx="2"
        fill="#398BFF14"
        stroke="#398BFF80"
      />
      <text x="250" y="322" textAnchor="middle" fontSize="10" letterSpacing="1.2" fill="#9FB3FF">
        CONTROLLED INFERENCE WINDOW
      </text>

      <line
        x1="250"
        y1="338"
        x2="250"
        y2="360"
        stroke="#8657FF99"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M245 360 L250 368 L255 360 Z" fill="#8657FF99" />

      {/* next token */}
      <rect x="170" y="370" width="160" height="34" rx="2" fill="#0D1020" stroke="#8657FF99" />
      <text x="250" y="391" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#E8EBFF">
        NEXT TOKEN
      </text>

      <text x="250" y="422" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#5D6784">
        STREAM PROCESSED ONCE · STATE CARRIED FORWARD
      </text>
    </svg>
  )
}
