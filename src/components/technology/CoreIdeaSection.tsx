import { Section } from '../layout/Section'

const CONVENTIONAL = [
  'Historical context is repeatedly included in inference.',
  'Context and compute can grow with longer interactions.',
]

const AVIKRAT = [
  'Process historical information into a compact representation.',
  'Retain persistent state across inference steps.',
  'Combine it with recent local context during decoding.',
]

export function CoreIdeaSection() {
  return (
    <Section tone="sunken" id="core-idea" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            01 — Core idea
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          Don't carry everything forward.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          Instead of re-supplying the full history with every step, the
          architecture separates two kinds of context: what the system already
          knows, and what it is working on right now.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-[3px] rounded-full bg-text-muted" />
              <p className="font-mono text-[9px] tracking-[0.22em] text-text-muted uppercase sm:text-[10px]">
                Conventional inference
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-border bg-surface-raised">
              <RepeatingContextDiagram />
            </div>

            <ul className="mt-6 space-y-4">
              {CONVENTIONAL.map((item) => (
                <li key={item} className="flex items-start gap-3 pt-3 border-t border-border first:border-t-0 first:pt-0 last:pb-0">
                  <span className="mt-1 flex shrink-0 items-center justify-center w-4 h-4 rounded-full bg-accent text-accent-contrast text-[10px] font-medium">
                    •
                  </span>
                  <p className="text-[13px] leading-[1.6] text-text-secondary sm:text-sm">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:col-span-2 lg:block flex items-center justify-center">
            <ProcessOnceGlyph />
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-[3px] rounded-full bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]" />
              <p className="font-mono text-[9px] tracking-[0.22em] text-accent uppercase sm:text-[10px]">
                AVIKRAT research
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-accent/25 bg-accent/5">
              <RetainedStateDiagram />
            </div>

            <ul className="mt-6 space-y-4">
              {AVIKRAT.map((item) => (
                <li key={item} className="flex items-start gap-3 pt-3 border-t border-border first:border-t-0 first:pt-0 last:pb-0">
                  <span className="mt-1 flex shrink-0 items-center justify-center w-4 h-4 rounded-full bg-accent text-accent-contrast text-[10px] font-medium">
                    •
                  </span>
                  <p className="text-[13px] leading-[1.6] text-text-secondary sm:text-sm">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase sm:mt-12 sm:text-[10px]">
          The difference is architectural — a research direction, not a measured result.
        </p>
      </div>
    </Section>
  )
}

function RepeatingContextDiagram() {
  return (
    <svg viewBox="0 0 400 150" role="img" aria-label="Context repeated in full at every step" className="h-auto w-full">
      <line x1="30" y1="78" x2="370" y2="78" stroke="#c7c7cc" strokeWidth="1" />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={34 + i * 31} y={42} width="9" height="18" rx="1" fill="#c7c7cc" opacity={0.35 + (i % 3) * 0.14} />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={34 + i * 31} y={92} width="9" height="18" rx="1" fill="#c7c7cc" opacity={0.2 + (i % 2) * 0.18} />
      ))}
      <text x="34" y="30" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#86868b">CONTEXT CARRIED FORWARD IN FULL</text>
      <text x="34" y="140" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#86868b">EVERY STEP REPEATS THE SAME HISTORY</text>
    </svg>
  )
}

function RetainedStateDiagram() {
  return (
    <svg viewBox="0 0 400 150" role="img" aria-label="Compact representation retained across inference" className="h-auto w-full">
      <defs>
        <linearGradient id="cs-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071e3" />
          <stop offset="100%" stopColor="#0071e3" />
        </linearGradient>
        <radialGradient id="cs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071e3" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0071e3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <line x1="30" y1="78" x2="370" y2="78" stroke="rgba(0,113,227,0.4)" strokeWidth="1" />

      <circle cx="96" cy="78" r="46" fill="url(#cs-glow)" />
      <circle cx="96" cy="78" r="22" fill="#0071e3" />

      {[0, 1, 2].map((i) => (
        <rect key={i} x={180 + i * 30} y={i === 2 ? 60 : 44} width="9" height="18" rx="1" fill="#0071e3" opacity={0.45 + (i % 2) * 0.25} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={180 + i * 30} y={86} width="9" height="18" rx="1" fill="#0071e3" opacity={0.25 + (i % 2) * 0.2} />
      ))}
      <rect x="312" y="54" width="34" height="48" rx="2" fill="none" stroke="rgba(0,113,227,0.5)" strokeWidth="1" />

      <text x="34" y="30" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#0071e3">COMPACT STATE + RECENT CONTEXT</text>
      <text x="34" y="140" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#0071e3">STATE IS RETAINED · ONLY THE WINDOW MOVES</text>
    </svg>
  )
}

function ProcessOnceGlyph() {
  return (
    <svg viewBox="0 0 200 120" role="img" aria-label="Process once: history is condensed into a persistent state" className="mx-auto h-auto w-full max-w-[180px]">
      <defs>
        <linearGradient id="po-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0071e3" />
          <stop offset="100%" stopColor="#0071e3" />
        </linearGradient>
      </defs>

      <line x1="20" y1="60" x2="150" y2="60" stroke="rgba(0,113,227,0.3)" strokeWidth="1" />
      <path d="M150 52 L174 60 L150 68 Z" fill="#0071e3" />
      <line x1="72" y1="60" x2="78" y2="96" stroke="rgba(0,113,227,0.25)" strokeWidth="1" />
      <line x1="96" y1="60" x2="62" y2="96" stroke="rgba(0,113,227,0.25)" strokeWidth="1" />
      <rect x="56" y="96" width="40" height="14" rx="2" fill="none" stroke="rgba(0,113,227,0.5)" strokeWidth="1" />
      <text x="20" y="36" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#86868b">PROCESS</text>
      <text x="20" y="50" fontFamily="inherit" fontSize="10" letterSpacing="2" fill="#86868b">ONCE</text>
    </svg>
  )
}
