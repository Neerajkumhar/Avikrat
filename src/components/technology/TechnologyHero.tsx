/**
 * Hero — the Technology page opens the argument.
 *
 * Two-column editorial layout: the Isometra headline commands the left eight
 * columns; a miniature "context → persistent state" schematic floats beside it
 * on the right, drawn in the page's marker language (hairlines, mono labels,
 * one blue→violet core). No imagery of brains or machines — the retained state
 * is the subject, not the model.
 */
export function TechnologyHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] bg-[#050711] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(40,107,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(40,107,255,0.07)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(85,166,255,0.14),rgba(134,87,255,0.07)_55%,transparent_72%)] sm:-right-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[5px] w-[5px] bg-[#286BFF] shadow-[0_0_12px_rgba(40,107,255,0.85)]"
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / Technology
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="font-display font-normal leading-[1.02] tracking-[-0.02em] text-[clamp(1.5rem,5.6vw,2.5rem)] text-white sm:text-[clamp(2.5rem,6vw,3.375rem)] lg:text-[clamp(46px,4.1vw,58px)]">
              Persistent state for long-running{' '}
              <span className="bg-gradient-to-r from-[#55A6FF] to-[#8657FF] bg-clip-text text-transparent">
                AI.
              </span>
            </h1>

            <p className="mt-7 max-w-[620px] text-sm leading-[1.7] text-[#A5ADC4] text-pretty sm:mt-8 sm:text-[15px]">
              AVIKRAT is researching an inference architecture designed to
              separate historical information from the active local context
              used during decoding.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pt-2">
            <HeroStateRail />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 sm:mt-16">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px] bg-[#286BFF]"
            />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Inference architecture — research series
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-white/10" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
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
          <stop offset="0%" stopColor="#55A6FF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="hs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#55A6FF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#55A6FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* history — raw context entering the system */}
      <text
        x="34"
        y="30"
        fontFamily="inherit"
        fontSize="11"
        letterSpacing="3"
        fill="#6C7A99"
      >
        HISTORY
      </text>
      {[
        [0.22, 48],
        [0.14, 66],
        [0.22, 84],
        [0.14, 102],
        [0.22, 120],
        [0.14, 138],
        [0.22, 156],
      ].map(([opacity, y], i) => (
        <rect
          key={i}
          x="34"
          y={y}
          width="132"
          height="10"
          rx="2"
          fill="#97A7C3"
          opacity={opacity}
        />
      ))}

      {/* carried forward — a muted, repeated chevron */}
      <path
        d="M184 96 l14 10 -14 10"
        fill="none"
        stroke="#3A4460"
        strokeWidth="1.5"
      />
      <path
        d="M200 96 l14 10 -14 10"
        fill="none"
        stroke="#3A4460"
        strokeWidth="1.5"
      />
      <text
        x="182"
        y="88"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#6C7A99"
      >
        REPEAT
      </text>

      {/* process once — converging funnel into the core */}
      <line
        x1="238"
        y1="72"
        x2="300"
        y2="136"
        stroke="rgba(40,107,255,0.55)"
        strokeWidth="1.5"
      />
      <line
        x1="238"
        y1="214"
        x2="300"
        y2="136"
        stroke="rgba(40,107,255,0.55)"
        strokeWidth="1.5"
      />
      <text
        x="308"
        y="66"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#6C7A99"
      >
        PROCESS ONCE
      </text>

      {/* persistent state — the compact, glowing core */}
      <circle cx="344" cy="136" r="56" fill="url(#hs-glow)" />
      <circle cx="344" cy="136" r="30" fill="url(#hs-core)" />
      <circle
        cx="344"
        cy="136"
        r="35"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      <text
        x="344"
        y="188"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#B6C2FF"
      >
        PERSISTENT STATE
      </text>

      {/* local decode — recent context beside the retained state */}
      <rect x="332" y="226" width="56" height="8" rx="2" fill="#55A6FF" opacity="0.65" />
      <text
        x="344"
        y="252"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="1.5"
        fill="#6C7A99"
      >
        LOCAL CONTEXT
      </text>
    </svg>
  )
}