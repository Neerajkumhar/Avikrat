import { useRef } from 'react'
import { Button } from '../buttons/Button'
import { useReveal } from '../../hooks/useReveal'
import { RESOURCES_SURFACE, FLOW_PULSE } from './resourcesSurface'

/**
 * Featured — "A different way to think about inference state."
 *
 * The single highlighted idea of the library: the shift from re-reading a
 * growing context on every step to processing it once and carrying a compact
 * persistent state forward. Presented as the page's editorial centrepiece, with
 * the two onward routes that explain the architecture and the research behind
 * it.
 */
export function FeaturedResourceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reveal = useReveal(ref)

  return (
    <section
     
      className="relative isolate overflow-hidden border-t border-border text-text-primary"
      style={{ backgroundColor: RESOURCES_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${RESOURCES_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${RESOURCES_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />

      <div
        ref={ref}
        className={`relative z-10 mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 ${reveal}`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px]"
                style={{
                  backgroundColor: RESOURCES_SURFACE.violet,
                  boxShadow: `0 0 12px ${RESOURCES_SURFACE.violet}80`,
                }}
              />
              <p className="font-mono text-[9px] tracking-[0.25em] text-[#6E6E73] uppercase sm:text-[10px]">
                Featured / Architecture
              </p>
            </div>

            <h2 className="mt-6 font-display font-normal leading-[1.05] tracking-[-0.02em] text-[clamp(1.7rem,5.6vw,3.4rem)] text-[#1D1D1F] text-balance sm:text-[clamp(2.1rem,5vw,3.2rem)] lg:text-[clamp(40px,3.8vw,56px)]">
              A different way to think about inference state.
            </h2>

            <p className="mt-6 max-w-[560px] text-[15px] leading-[1.75] text-[#555555] text-pretty">
              A conventional model re-reads its whole context on every step, so
              the cost of memory and compute grows with the conversation. AVIKRAT
              explores processing that history once and carrying it forward as a
              compact persistent state.
            </p>

            <p className="mt-5 max-w-[560px] text-sm leading-[1.75] text-[#555555] text-pretty sm:text-[15px]">
              This is the idea the rest of the library elaborates. Start with the
              architecture, then follow it into the research that tests it.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="brand" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Technology
                </span>
              </Button>
              <Button to="/research" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Read the Research
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FeaturedStateDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * The featured instrument: two inference paths on the same ground. Above, a
 * context that is re-read every step (a long, evenly-lit run of ticks). Below,
 * the AVIKRAT direction — processed once, then carried as a compact state beside
 * a bounded recent window. The single flow pulse marks the direction of travel,
 * never decoration.
 */
function FeaturedStateDiagram() {
  const ticks = Array.from({ length: 22 })

  return (
    <svg
      viewBox="0 0 500 400"
      role="img"
      aria-label="Diagram comparing two inference paths. Conventional: a long context is re-read on every step. AVIKRAT: that context is processed once, then carried forward as a compact persistent state beside a bounded recent-context window."
      className="mx-auto h-auto w-full max-w-[500px]"
    >
      <defs>
        <linearGradient id="feat-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071E3" />
          <stop offset="100%" stopColor="#0071E3" />
        </linearGradient>
        <radialGradient id="feat-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071E3" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Conventional path */}
      <text x="20" y="20" fontSize="8" letterSpacing="2.5" fill="#6E6E73">
        CONVENTIONAL
      </text>
      <text x="20" y="38" fontSize="9" letterSpacing="1" fill="#86868B">
        context re-read every step
      </text>
      {ticks.map((_, i) => (
        <rect
          key={i}
          x={20 + i * 21}
          y={56}
          width="2.5"
          height="18"
          rx="0.5"
          fill="#6E6E73"
          opacity={0.4 + (i / 21) * 0.45}
        />
      ))}
      <line x1="20" y1="84" x2="480" y2="84" stroke="#D2D2D7" strokeWidth="1" />

      {/* the shift */}
      <line
        x1="250"
        y1="96"
        x2="250"
        y2="130"
        stroke="#0071E399"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M244 130 L250 140 L256 130 Z" fill="#0071E399" />
      <text x="266" y="120" fontSize="8" letterSpacing="1.6" fill="#0071E3">
        PROCESS ONCE
      </text>

      {/* AVIKRAT path */}
      <text x="20" y="170" fontSize="8" letterSpacing="2.5" fill="#6E6E73">
        AVIKRAT
      </text>
      <text x="20" y="188" fontSize="9" letterSpacing="1" fill="#86868B">
        compact state carried forward
      </text>

      <circle cx="120" cy="248" r="46" fill="url(#feat-glow)" />
      <polygon
        points="120,212 156,248 120,284 84,248"
        fill="#F5F5F7"
        stroke="url(#feat-core)"
        strokeWidth="1.5"
      />
      <text x="120" y="246" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#0071E3">
        PERSISTENT
      </text>
      <text x="120" y="258" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#0071E3">
        STATE
      </text>

      <line
        x1="162"
        y1="248"
        x2="196"
        y2="248"
        stroke="#0071E399"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M196 243 L204 248 L196 253 Z" fill="#0071E399" />

      <rect
        x="210"
        y="226"
        width="130"
        height="44"
        rx="2"
        fill="#0071E312"
        stroke="#0071E359"
        strokeDasharray="4 3"
      />
      <text x="275" y="245" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#0071E3">
        RECENT CONTEXT
      </text>
      <text x="275" y="258" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#6E6E73">
        WINDOW (BOUNDED)
      </text>

      <line x1="20" y1="308" x2="480" y2="308" stroke="#D2D2D7" strokeWidth="1" />
      <text x="250" y="342" textAnchor="middle" fontSize="8.5" letterSpacing="1.4" fill="#0071E3">
        COST SET ONCE · NOT PER STEP
      </text>
      <text x="250" y="372" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#6E6E73">
        A RESEARCH DIRECTION · NOT MEASURED RESULTS
      </text>
    </svg>
  )
}
