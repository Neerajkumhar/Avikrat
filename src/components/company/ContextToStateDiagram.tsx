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
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="ci-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* inputs */}
      <rect x="30" y="26" width="180" height="42" rx="2" fill="#398BFF12" stroke="#398BFF66" />
      <text x="120" y="52" textAnchor="middle" fontSize="9.5" letterSpacing="1.4" fill="#9FB3FF">
        LONG HISTORY
      </text>

      <rect x="250" y="26" width="180" height="42" rx="2" fill="#0D1020" stroke="#242A40" strokeDasharray="4 3" />
      <text x="340" y="52" textAnchor="middle" fontSize="9.5" letterSpacing="1.4" fill="#A1A9BF">
        RECENT CONTEXT
      </text>

      {/* history -> process once -> core */}
      <line x1="120" y1="68" x2="120" y2="100" stroke="#398BFF99" strokeWidth="1.5" className={FLOW_PULSE} />
      <path d="M115 100 L120 108 L125 100 Z" fill="#398BFF99" />
      <text x="132" y="90" fontSize="8" letterSpacing="1.4" fill="#6C7A99">
        PROCESSED ONCE
      </text>

      <circle cx="120" cy="152" r="54" fill="url(#ci-glow)" />
      <polygon points="160,152 140,117.4 100,117.4 80,152 100,186.6 140,186.6" fill="#0D1020" stroke="url(#ci-core)" strokeWidth="1.5" />
      <text x="120" y="149" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#CFD6FF">
        PERSISTENT
      </text>
      <text x="120" y="161" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#CFD6FF">
        STATE
      </text>

      {/* recent window straight down */}
      <line x1="340" y1="68" x2="340" y2="270" stroke="#242A40" strokeWidth="1.5" />
      <text x="352" y="150" fontSize="8" letterSpacing="1.4" fill="#6C7A99">
        KEPT VERBATIM
      </text>

      {/* both into the bounded active window */}
      <line x1="120" y1="188" x2="120" y2="288" stroke="#398BFF99" strokeWidth="1.5" className={FLOW_PULSE} />
      <path d="M115 288 L120 296 L125 288 Z" fill="#398BFF99" />
      <path d="M335 288 L340 296 L345 288 Z" fill="#242A40" />

      <rect x="60" y="298" width="340" height="46" rx="2" fill="#398BFF14" stroke="#398BFF80" />
      <text x="230" y="326" textAnchor="middle" fontSize="10" letterSpacing="1.2" fill="#9FB3FF">
        BOUNDED ACTIVE INFERENCE WINDOW
      </text>

      <line x1="230" y1="344" x2="230" y2="368" stroke="#8657FF99" strokeWidth="1.5" className={FLOW_PULSE} />
      <path d="M225 368 L230 376 L235 368 Z" fill="#8657FF99" />

      <rect x="150" y="378" width="160" height="36" rx="2" fill="#0D1020" stroke="#8657FF99" />
      <text x="230" y="400" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#E8EBFF">
        NEXT TOKEN
      </text>

      <text x="230" y="432" textAnchor="middle" fontSize="8" letterSpacing="2" fill={COMPANY_SURFACE.muted}>
        CARRY LESS · RECOMPUTE LESS
      </text>
    </svg>
  )
}
