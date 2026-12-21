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
      viewBox="0 0 660 540"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual diagram: stacks of conversation history grow taller from turn 1 to turn 50, and the cost per response rises with them."
    >
      {/* rising cost curve */}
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
      <text x="400" y="46" fontSize="15" fontWeight="600" fill="#0071e3">
        Cost per response
      </text>
      <text x="400" y="68" fontSize="13" fill="#6e6e73">
        rises every turn
      </text>

      {/* history stacks */}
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
            y={BASE_Y + 28}
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill="#1d1d1f"
          >
            {turn.label}
          </text>
          <text
            x={BAR_X[i] + BAR_W / 2}
            y={BASE_Y + 50}
            textAnchor="middle"
            fontSize="12"
            fill="#6e6e73"
          >
            {i === 0 ? 'short history' : i === TURNS.length - 1 ? 'full history' : 'more history'}
          </text>
        </g>
      ))}

      {/* baseline */}
      <line x1="8" y1={BASE_Y} x2="652" y2={BASE_Y} stroke="#d2d2d7" strokeWidth="1" />
    </svg>
  )
}

const POINTS = [
  { title: 'Every turn', body: 'the full history is re-read to answer once' },
  { title: 'Memory', body: 'scales with context length, not just model size' },
  { title: 'Cost', body: 'rises with every response in a long session' },
]

export function ProblemSection() {
  return (
    <Section tone="default" id="problem">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[7px] w-[7px] bg-accent" />
            <p className="font-mono text-[11px] tracking-[0.18em] text-text-primary uppercase">
              01 — The problem
            </p>
            <span className="h-px w-10 bg-border" />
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

          <p className="mt-7 max-w-[470px] text-[16px] leading-[1.65] text-text-secondary sm:text-[17px]">
            Every turn, conventional inference re-reads the entire
            conversation to generate the next response. As sessions get
            longer, context compounds — and so does the memory, compute and
            cost of every single answer.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-5 border-t border-border pt-7">
            {POINTS.map((point, i) => (
              <div
                key={point.title}
                className={i > 0 ? 'border-l border-border pl-5' : ''}
              >
                <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-text-primary">
                  {point.title}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-[1.55] text-text-muted">
                  {point.body}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 flex items-start gap-3 text-[15px] leading-[1.6] text-text-primary">
            <span className="mt-[11px] h-[2px] w-6 shrink-0 bg-accent" />
            <span>
              Longer history shouldn&rsquo;t mean
              <br />
              higher latency — or higher spend.
            </span>
          </p>
        </div>

        <figure>
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-text-primary uppercase">
              Same conversation, turn by turn
            </p>
            <p className="hidden items-center gap-2 text-[12px] text-text-muted sm:flex">
              <span className="inline-block h-3 w-4 border border-border bg-surface-sunken" />
              = history re-processed
            </p>
          </div>
          <HistoryDiagram />
          <figcaption className="mt-2 flex items-center gap-4 text-[13px] text-text-muted">
            <span className="h-px flex-1 bg-border" />
            <span className="text-center">
              Users don&rsquo;t start over. But you pay for the full history —
              every time. Conceptual — not measured.
            </span>
            <span className="h-px flex-1 bg-border" />
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
