import { FLOW_PULSE } from './deploySurface'

/**
 * Hero instrument for Custom Deployments.
 *
 * A single vertical stack: the application hands work to the model layer, which
 * runs through the AVIKRAT inference architecture — where a persistent state is
 * carried forward alongside a bounded recent-context window — before the
 * execution environment, and finally the monitoring / evaluation outputs. The
 * connector lines carry the site's single motion primitive (the flow pulse) to
 * say "state moves this way" — never to decorate.
 *
 * This is a conceptual layer view, not a production topology, and the caption
 * says so.
 */
export function DeploymentStackDiagram() {
  return (
    <svg
      viewBox="0 0 520 490"
      role="img"
      aria-label="Layer diagram: an application hands work to a model layer, which runs through the AVIKRAT inference architecture. There, a persistent state is carried forward alongside a bounded recent-context window, before passing to the execution environment and on to the monitoring and evaluation outputs. A conceptual layer view, not a production topology."
      className="mx-auto h-auto w-full max-w-[520px]"
    >
      <defs>
        <linearGradient id="dep-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071E3" />
          <stop offset="100%" stopColor="#0071E3" />
        </linearGradient>
        <radialGradient id="dep-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071E3" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <text x="24" y="18" fontSize="8" letterSpacing="2.5" fill="#6E6E73">
        DEPLOYMENT STACK
      </text>

      {/* application / agent */}
      <rect x="150" y="32" width="220" height="44" rx="2" fill="#0071E312" stroke="#0071E359" />
      <text x="260" y="59" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#0071E3">
        APPLICATION / AGENT
      </text>

      <Connector y1={76} y2={98} />

      {/* model layer */}
      <rect x="130" y="98" width="260" height="44" rx="2" fill="#0071E314" stroke="#0071E366" />
      <text x="260" y="125" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#0071E3">
        MODEL LAYER
      </text>

      <Connector y1={142} y2={164} />

      {/* avikrat inference architecture */}
      <circle cx="260" cy="248" r="118" fill="url(#dep-glow)" />
      <rect
        x="64"
        y="164"
        width="392"
        height="140"
        rx="2"
        fill="#0071E31A"
        stroke="url(#dep-core)"
        strokeWidth="1.5"
      />
      <text x="260" y="190" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#0071E3">
        AVIKRAT INFERENCE ARCHITECTURE
      </text>

      <rect x="92" y="206" width="164" height="46" rx="2" fill="#F5F5F7" stroke="#0071E399" />
      <text x="174" y="226" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#1D1D1F">
        PERSISTENT
      </text>
      <text x="174" y="239" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#1D1D1F">
        STATE
      </text>

      <rect
        x="264"
        y="206"
        width="164"
        height="46"
        rx="2"
        fill="#0071E312"
        stroke="#0071E359"
        strokeDasharray="4 3"
      />
      <text x="346" y="226" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#0071E3">
        RECENT CONTEXT
      </text>
      <text x="346" y="239" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#6E6E73">
        WINDOW
      </text>

      <line
        x1="174"
        y1="252"
        x2="174"
        y2="272"
        stroke="#0071E380"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <line
        x1="346"
        y1="252"
        x2="346"
        y2="272"
        stroke="#0071E380"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <text x="260" y="286" textAnchor="middle" fontSize="8" letterSpacing="1.5" fill="#6E6E73">
        STATE CARRIED FORWARD · WINDOW BOUNDED
      </text>

      <Connector y1={304} y2={326} />

      {/* execution environment */}
      <rect x="140" y="326" width="240" height="44" rx="2" fill="#0071E314" stroke="#0071E366" />
      <text x="260" y="353" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#0071E3">
        EXECUTION ENVIRONMENT
      </text>

      <Connector y1={370} y2={392} />

      {/* monitoring & evaluation */}
      <rect x="120" y="392" width="280" height="48" rx="2" fill="#F5F5F7" stroke="#0071E399" />
      <text x="260" y="421" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#1D1D1F">
        MONITORING &amp; EVALUATION
      </text>

      <text x="260" y="472" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#6E6E73">
        CONCEPTUAL LAYER VIEW · NOT A PRODUCTION TOPOLOGY
      </text>
    </svg>
  )
}

function Connector({ y1, y2 }: { y1: number; y2: number }) {
  return (
    <>
      <line
        x1="260"
        y1={y1}
        x2="260"
        y2={y2 - 8}
        stroke="#0071E399"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d={`M255 ${y2 - 8} L260 ${y2} L265 ${y2 - 8} Z`} fill="#0071E399" />
    </>
  )
}
