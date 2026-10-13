import { TechSectionShell } from './TechSectionShell'

const CONVENTIONAL = [
  'Historical context is repeatedly included in inference.',
  'Context and compute can grow with longer interactions.',
]

const AVIKRAT = [
  'Process historical information into a compact representation.',
  'Retain persistent state across inference steps.',
  'Combine it with recent local context during decoding.',
]

/**
 * Section 02 — the core idea.
 *
 * Two inference paths drawn as engineering schematics: the conventional path
 * mutes into the background as context that repeats; the AVIKRAT path resolves
 * into a single retained core. A "process once" glyph sits between them.
 */
export function CoreIdeaSection() {
  return (
    <TechSectionShell
      id="core-idea"
      index="01"
      label="Core idea"
      title="Don't carry everything forward."
      lede="Instead of re-supplying the full history with every step, the architecture separates two kinds of context: what the system already knows, and what it is working on right now."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-12">
        {/* Conventional path */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[3px] w-[3px] bg-[#3A4460]" />
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#67728C] uppercase sm:text-[10px]">
              Conventional inference
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-[2px] border border-white/[0.06] bg-white/[0.01]">
            <RepeatingContextDiagram />
          </div>

          <ul className="mt-6">
            {CONVENTIONAL.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-t border-white/[0.05] py-3 first:border-t-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-[#3A4460]"
                />
                <p className="text-[13px] leading-[1.6] text-[#67728C] sm:text-sm">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Transformation glyph */}
        <div className="hidden lg:col-span-2 lg:block">
          <ProcessOnceGlyph />
        </div>

        {/* AVIKRAT path */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[3px] w-[3px] bg-[#286BFF] shadow-[0_0_8px_rgba(40,107,255,0.9)]"
            />
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#9BB1FF] uppercase sm:text-[10px]">
              AVIKRAT research
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-[2px] border border-[#286BFF]/25 bg-[#286BFF]/[0.03]">
            <RetainedStateDiagram />
          </div>

          <ul className="mt-6">
            {AVIKRAT.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-t border-white/[0.05] py-3 first:border-t-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-[#286BFF] shadow-[0_0_8px_rgba(40,107,255,0.8)]"
                />
                <p className="text-[13px] leading-[1.6] text-[#B9C4DD] sm:text-sm">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 font-mono text-[9px] tracking-[0.18em] text-[#5D6784] uppercase sm:mt-12 sm:text-[10px]">
        The difference is architectural — a research direction, not a measured
        result.
      </p>
    </TechSectionShell>
  )
}

function RepeatingContextDiagram() {
  return (
    <svg viewBox="0 0 400 150" role="img" aria-label="Context repeated in full at every step" className="h-auto w-full">
      <line
        x1="30"
        y1="78"
        x2="370"
        y2="78"
        stroke="#3A4460"
        strokeWidth="1"
      />
      {Array.from({ length: 11 }, (_, i) => (
        <rect
          key={i}
          x={34 + i * 31}
          y={42}
          width="9"
          height="18"
          rx="1"
          fill="#3A4460"
          opacity={0.35 + (i % 3) * 0.14}
        />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <rect
          key={i}
          x={34 + i * 31}
          y={92}
          width="9"
          height="18"
          rx="1"
          fill="#3A4460"
          opacity={0.2 + (i % 2) * 0.18}
        />
      ))}
      <text
        x="34"
        y="30"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#67728C"
      >
        CONTEXT CARRIED FORWARD IN FULL
      </text>
      <text
        x="34"
        y="140"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#67728C"
      >
        EVERY STEP REPEATS THE SAME HISTORY
      </text>
    </svg>
  )
}

function RetainedStateDiagram() {
  return (
    <svg viewBox="0 0 400 150" role="img" aria-label="Compact representation retained across inference" className="h-auto w-full">
      <defs>
        <linearGradient id="cs-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#55A6FF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="cs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#55A6FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#55A6FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <line
        x1="30"
        y1="78"
        x2="370"
        y2="78"
        stroke="rgba(40,107,255,0.55)"
        strokeWidth="1"
      />

      <circle cx="96" cy="78" r="46" fill="url(#cs-glow)" />
      <circle cx="96" cy="78" r="22" fill="url(#cs-core)" />

      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={180 + i * 30}
          y={i === 2 ? 60 : 44}
          width="9"
          height="18"
          rx="1"
          fill="#55A6FF"
          opacity={0.45 + (i % 2) * 0.25}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={180 + i * 30}
          y={86}
          width="9"
          height="18"
          rx="1"
          fill="#55A6FF"
          opacity={0.25 + (i % 2) * 0.2}
        />
      ))}
      <rect
        x="312"
        y="54"
        width="34"
        height="48"
        rx="2"
        fill="none"
        stroke="rgba(134,87,255,0.7)"
        strokeWidth="1"
      />

      <text
        x="34"
        y="30"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#9BB1FF"
      >
        COMPACT STATE + RECENT CONTEXT
      </text>
      <text
        x="34"
        y="140"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#9BB1FF"
      >
        STATE IS RETAINED · ONLY THE WINDOW MOVES
      </text>
    </svg>
  )
}

function ProcessOnceGlyph() {
  return (
    <svg
      viewBox="0 0 200 120"
      role="img"
      aria-label="Process once: history is condensed into a persistent state"
      className="mx-auto h-auto w-full max-w-[180px]"
    >
      <defs>
        <linearGradient id="po-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#55A6FF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
      </defs>

      <line x1="20" y1="60" x2="150" y2="60" stroke="rgba(40,107,255,0.4)" strokeWidth="1" />
      <path
        d="M150 52 L174 60 L150 68 Z"
        fill="url(#po-grad)"
      />
      <line
        x1="72"
        y1="60"
        x2="78"
        y2="96"
        stroke="rgba(40,107,255,0.35)"
        strokeWidth="1"
      />
      <line
        x1="96"
        y1="60"
        x2="62"
        y2="96"
        stroke="rgba(40,107,255,0.35)"
        strokeWidth="1"
      />
      <rect
        x="56"
        y="96"
        width="40"
        height="14"
        rx="2"
        fill="none"
        stroke="rgba(134,87,255,0.75)"
        strokeWidth="1"
      />
      <text
        x="20"
        y="36"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#7E8CA8"
      >
        PROCESS
      </text>
      <text
        x="20"
        y="50"
        fontFamily="inherit"
        fontSize="10"
        letterSpacing="2"
        fill="#7E8CA8"
      >
        ONCE
      </text>
    </svg>
  )
}