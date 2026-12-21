import { BM_SURFACE } from './benchmarksSurface'

/**
 * Hero — the Benchmarks page opens the comparison.
 *
 * Editorial two-column composition: the Isometra headline commands the left
 * eight columns; a restrained "measurement apparatus" floats on the right.
 * The schematic shows ONE base model feeding two inference lanes that
 * converge on a single locked read-out — the same-model A/B promise, drawn
 * without any invented curve. Pending validation, always honest.
 */
export function BenchmarksHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: BM_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${BM_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${BM_SURFACE.accent}12 1px, transparent 1px)`,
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
              backgroundColor: BM_SURFACE.accent,
              boxShadow: `0 0 12px ${BM_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / Benchmarks
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.6rem,6vw,2.75rem)] text-[#F7F8FF] sm:text-[clamp(2.5rem,6.2vw,3.5rem)] lg:text-[clamp(48px,5.4vw,72px)]">
              The numbers
              <br />
              will speak for{' '}
              <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
                themselves.
              </span>
            </h1>

            <p className="mt-7 max-w-[620px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:mt-8 sm:text-[15px]">
              We evaluate persistent-state inference against conventional
              inference using the same underlying model and transparent
              evaluation methods. Results are published as measurements become
              available.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pt-2">
            <HeroBenchSchematic />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 sm:mt-16">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px]"
              style={{ backgroundColor: BM_SURFACE.accent }}
            />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Evaluation framework — research series
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-white/10" />
            <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
              Same model · Transparent method
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroBenchSchematic() {
  return (
    <svg
      viewBox="0 0 440 336"
      role="img"
      aria-label="Schematic: one base model feeds both a conventional inference lane and an AVIKRAT persistent-state lane, which converge on a single measurement read-out pending validation"
      className="h-auto w-full max-w-[520px]"
    >
      <defs>
        <linearGradient id="bm-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="bm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* single source — one model, both configurations */}
      <text
        x="220"
        y="22"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#6C7A99"
      >
        SAME MODEL · BOTH CONFIGURATIONS
      </text>
      <rect
        x="150"
        y="34"
        width="140"
        height="30"
        rx="3"
        fill="#0D1020"
        stroke="#242A40"
      />
      <text
        x="220"
        y="53"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="11"
        letterSpacing="2"
        fill="#E8EBFF"
      >
        BASE MODEL
      </text>

      {/* split into two lanes */}
      <line x1="220" y1="64" x2="150" y2="124" stroke="#2A3350" strokeWidth="1.5" />
      <line x1="220" y1="64" x2="290" y2="124" stroke="#398BFF80" strokeWidth="1.5" />

      {/* lane headers */}
      <text
        x="130"
        y="116"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#6C7A99"
      >
        CONVENTIONAL
      </text>
      <text
        x="310"
        y="116"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#9FB3FF"
      >
        AVIKRAT
      </text>

      {/* conventional lane — repeated re-processing */}
      {[136, 168, 200].map((y) => (
        <rect
          key={y}
          x="86"
          y={y}
          width="88"
          height="16"
          rx="2"
          fill="#0A0E1C"
          stroke="#2A3350"
        />
      ))}
      <line x1="130" y1="152" x2="130" y2="168" stroke="#2A3350" strokeWidth="1" />
      <line x1="130" y1="184" x2="130" y2="200" stroke="#2A3350" strokeWidth="1" />
      <text
        x="130"
        y="236"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#5D6784"
      >
        RE-READS HISTORY
      </text>

      {/* AVIKRAT lane — process once, keep state */}
      {[136, 168, 200].map((y) => (
        <rect
          key={y}
          x="266"
          y={y}
          width="88"
          height="16"
          rx="2"
          fill="#398BFF1F"
          stroke="#398BFF80"
        />
      ))}
      <line x1="310" y1="152" x2="310" y2="168" stroke="#398BFF66" strokeWidth="1" />
      <line x1="310" y1="184" x2="310" y2="200" stroke="#398BFF66" strokeWidth="1" />
      <text
        x="310"
        y="236"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#9FB3FF"
      >
        PROCESS ONCE · KEEP STATE
      </text>

      {/* converge on the measurement gate */}
      <line x1="130" y1="216" x2="182" y2="248" stroke="#398BFF59" strokeWidth="1.5" />
      <line x1="310" y1="216" x2="258" y2="248" stroke="#398BFF59" strokeWidth="1.5" />

      {/* gate — six tick read-outs, still locked */}
      <circle cx="220" cy="274" r="56" fill="url(#bm-glow)" />
      <rect
        x="150"
        y="250"
        width="140"
        height="48"
        rx="3"
        fill="#0D1020"
        stroke="#398BFF80"
      />
      {[168, 190, 212, 234, 256, 278].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1="260"
          x2={x}
          y2="270"
          stroke={i === 0 ? '#8657FF' : '#6C7A99'}
          strokeWidth={i === 0 ? 2 : 1.5}
        />
      ))}
      <text
        x="220"
        y="286"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="9"
        letterSpacing="2"
        fill="#9FB3FF"
      >
        PENDING VALIDATION
      </text>
      <text
        x="220"
        y="318"
        textAnchor="middle"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#6C7A99"
      >
        MEASURE
      </text>
    </svg>
  )
}