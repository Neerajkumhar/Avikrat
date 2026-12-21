import { COMPANY_SURFACE, FLOW_PULSE } from './companySurface'

/**
 * Context → persistent state → bounded active window.
 *
 * Two inputs reach the inference window: accumulated history, processed once
 * into a persistent state, and a small recent context kept verbatim. The
 * diagram states the architectural idea only. It makes no claim about measured
 * behaviour, which is why nothing here carries a number.
 */
export function ContextToStateDiagram() {
  return (
    <svg
      viewBox="0 0 460 440"
      role="img"
      aria-label="Diagram: accumulated long history is processed once into a persistent state; a small recent-context window is kept verbatim; together they feed a bounded active inference window that produces the next token."
      className="mx-auto h-auto w-full max-w-[460px]"
    >
      <defs>
        <linearGradient id="ci-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071E3" />
          <stop offset="100%" stopColor="#0071E3" />
        </linearGradient>
        <radialGradient id="ci-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071E3" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* inputs */}
      <rect x="30" y="26" width="180" height="42" rx="2" fill="#0071E312" stroke="#0071E366" />
      <text x="120" y="52" textAnchor="middle" fontSize="9.5" letterSpacing="1.4" fill="#0071E3">
        LONG HISTORY
      </text>

      <rect x="250" y="26" width="180" height="42" rx="2" fill="#F5F5F7" stroke="#D2D2D7" strokeDasharray="4 3" />
      <text x="340" y="52" textAnchor="middle" fontSize="9.5" letterSpacing="1.4" fill="#555555">
        RECENT CONTEXT
      </text>

      {/* history -> process once -> core */}
      <line x1="120" y1="68" x2="120" y2="100" stroke="#0071E399" strokeWidth="1.5" className={FLOW_PULSE} />
      <path d="M115 100 L120 108 L125 100 Z" fill="#0071E399" />
      <text x="132" y="90" fontSize="8" letterSpacing="1.4" fill="#6E6E73">
        PROCESSED ONCE
      </text>

      <circle cx="120" cy="152" r="54" fill="url(#ci-glow)" />
      <polygon points="160,152 140,117.4 100,117.4 80,152 100,186.6 140,186.6" fill="#F5F5F7" stroke="url(#ci-core)" strokeWidth="1.5" />
      <text x="120" y="149" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#0071E3">
        PERSISTENT
      </text>
      <text x="120" y="161" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#0071E3">
        STATE
      </text>

      {/* recent window straight down */}
      <line x1="340" y1="68" x2="340" y2="270" stroke="#D2D2D7" strokeWidth="1.5" />
      <text x="352" y="150" fontSize="8" letterSpacing="1.4" fill="#6E6E73">
        KEPT VERBATIM
      </text>

      {/* both into the bounded active window */}
      <line x1="120" y1="188" x2="120" y2="288" stroke="#0071E399" strokeWidth="1.5" className={FLOW_PULSE} />
      <path d="M115 288 L120 296 L125 288 Z" fill="#0071E399" />
      <path d="M335 288 L340 296 L345 288 Z" fill="#D2D2D7" />

      <rect x="60" y="298" width="340" height="46" rx="2" fill="#0071E314" stroke="#0071E380" />
      <text x="230" y="326" textAnchor="middle" fontSize="10" letterSpacing="1.2" fill="#0071E3">
        BOUNDED ACTIVE INFERENCE WINDOW
      </text>

      <line x1="230" y1="344" x2="230" y2="368" stroke="#0071E399" strokeWidth="1.5" className={FLOW_PULSE} />
      <path d="M225 368 L230 376 L235 368 Z" fill="#0071E399" />

      <rect x="150" y="378" width="160" height="36" rx="2" fill="#F5F5F7" stroke="#0071E399" />
      <text x="230" y="400" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#1D1D1F">
        NEXT TOKEN
      </text>

      <text x="230" y="432" textAnchor="middle" fontSize="8" letterSpacing="2" fill={COMPANY_SURFACE.muted}>
        CARRY LESS · RECOMPUTE LESS
      </text>
    </svg>
  )
}
