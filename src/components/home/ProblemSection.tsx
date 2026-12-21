import { Section } from '../layout/Section'

const TURNS = [
  { label: 'Turn 1', blocks: 3 },
  { label: 'Turn 5', blocks: 6 },
  { label: 'Turn 10', blocks: 9 },
  { label: 'Turn 25', blocks: 13 },
  { label: 'Turn 50', blocks: 17 },
]

const BASE_Y = 452
const BLOCK_H = 22
const BAR_W = 76
const BAR_X = [36, 164, 292, 420, 548]

function HistoryDiagram() {
  return (
    <svg
      viewBox="0 0 660 500"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual diagram: stacks of conversation history grow taller from turn 1 to turn 50, and the cost per response rises with them."
    >
      <path
        d="M 24 348 C 190 300, 330 226, 438 132 C 486 90, 522 58, 548 34"
        fill="none"
        stroke="#0071e3"
        strokeWidth="2"
      />
      <path
        d="M 532 36 L 550 30 L 546 50"
        fill="none"
        stroke="#0071e3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="400" y="52" fontSize="15" fontWeight="600" fill="#0071e3">
        Cost per response
      </text>

      {TURNS.map((turn, i) => (
        <g key={turn.label}>
          {Array.from({ length: turn.blocks }).map((_, b) => (
            <rect
              key={b}
              x={BAR_X[i]}
              y={BASE_Y - (b + 1) * BLOCK_H}
              width={BAR_W}
              height={BLOCK_H}
              fill={b === turn.blocks - 1 && i === TURNS.length - 1 ? '#e8f1fc' : '#f5f5f7'}
              stroke="#d2d2d7"
              strokeWidth="1"
            />
          ))}
          <text
            x={BAR_X[i] + BAR_W / 2}
            y={BASE_Y + 30}
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill="#1d1d1f"
          >
            {turn.label}
          </text>
        </g>
      ))}

      <line x1="8" y1={BASE_Y} x2="652" y2={BASE_Y} stroke="#d2d2d7" strokeWidth="1" />
    </svg>
  )
}

export function ProblemSection() {
  return (
    <Section tone="default" id="problem">
      <div className="grid items-center gap-16 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24 lg:py-16">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-[7px] w-[7px] bg-accent" />
            <p className="font-mono text-[11px] tracking-[0.18em] text-text-primary uppercase">
              01 — The problem
            </p>
          </div>

          <h2 className="font-display text-[clamp(42px,5.4vw,68px)] leading-[1.02] font-bold tracking-[-0.03em] text-text-primary">
            History keeps
            <br />
            growing.
            <br />
            So does
            <br />
            the <span className="text-accent">bill.</span>
          </h2>

          <p className="mt-8 max-w-[400px] text-[16px] leading-[1.65] text-text-secondary sm:text-[17px]">
            Every turn re-reads the entire conversation.
          </p>
        </div>

        <figure>
          <HistoryDiagram />
          <figcaption className="mt-4 text-right font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
            Conceptual — not measured
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
