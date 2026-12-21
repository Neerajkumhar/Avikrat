const SLABS = [
  { x: 52, y: 64 },
  { x: 44, y: 98 },
  { x: 56, y: 132 },
  { x: 46, y: 166 },
  { x: 54, y: 200 },
  { x: 44, y: 234 },
  { x: 52, y: 268 },
  { x: 46, y: 302 },
]

export function HeroDiagram() {
  return (
    <figure className="rounded-[28px] border border-border bg-[#F5F5F7] p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
          Fig. 01
        </p>
        <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
          Conceptual
        </p>
      </div>

      <svg
        viewBox="0 0 560 380"
        role="img"
        aria-label="Diagram comparing a tall stack of conversation history blocks in conventional inference with one compact persistent state block in AVIKRAT."
        className="mt-4 h-auto w-full"
      >
        {/* ground line */}
        <line x1="24" y1="344" x2="536" y2="344" stroke="#D2D2D7" strokeWidth="1" />

        {/* conventional: tall stack of history slabs */}
        {SLABS.map((slab, i) => (
          <g key={i}>
            <rect
              x={slab.x}
              y={slab.y}
              width="150"
              height="28"
              rx="6"
              fill="#FFFFFF"
              stroke="#D2D2D7"
              strokeWidth="1"
            />
            <line
              x1={slab.x + 14}
              y1={slab.y + 11}
              x2={slab.x + 96}
              y2={slab.y + 11}
              stroke="#C7C7CC"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1={slab.x + 14}
              y1={slab.y + 20}
              x2={slab.x + 68}
              y2={slab.y + 20}
              stroke="#E3E3E8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        ))}
        {/* newest turn arriving on top */}
        <rect
          x="58"
          y="30"
          width="150"
          height="28"
          rx="6"
          fill="#EAF3FE"
          stroke="#0071E3"
          strokeWidth="1"
          strokeDasharray="5 4"
        />
        <text
          x="133"
          y="48"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1"
          fill="#0071E3"
        >
          NEW TURN
        </text>

        {/* arrow */}
        <line x1="248" y1="204" x2="322" y2="204" stroke="#0071E3" strokeWidth="2" />
        <polyline
          points="310,192 324,204 310,216"
          fill="none"
          stroke="#0071E3"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* AVIKRAT: one compact persistent state block */}
        <rect x="368" y="204" width="140" height="140" rx="16" fill="#0071E3" />
        <rect
          x="396"
          y="232"
          width="84"
          height="84"
          rx="10"
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1"
        />
        <rect x="420" y="256" width="36" height="36" rx="6" fill="#FFFFFF" />
        <text
          x="438"
          y="368"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1"
          fill="#6E6E73"
        >
          STATE
        </text>
      </svg>

      <div className="mt-2 grid grid-cols-2 gap-6">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.08em] text-text-primary uppercase">
            Conventional
          </p>
          <p className="mt-1 text-[13px] leading-[1.55] text-text-secondary">
            Entire history, reprocessed every turn.
          </p>
        </div>
        <div>
          <p className="text-[13px] font-semibold tracking-[0.08em] text-accent uppercase">
            AVIKRAT
          </p>
          <p className="mt-1 text-[13px] leading-[1.55] text-text-secondary">
            One compact persistent state.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {['state', 'context', 'memory'].map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-border bg-white px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-text-secondary"
          >
            {chip}
          </span>
        ))}
      </div>

      <figcaption className="mt-6 border-t border-border pt-4 font-mono text-[11px] leading-[1.6] tracking-[0.12em] text-text-muted uppercase">
        Conceptual comparison · Proof of concept · Validation in progress
      </figcaption>
    </figure>
  )
}
