import { StageConnector } from './StageConnector'

interface ColumnStage {
  title: string
  emphasis: boolean
}

const traditional: ColumnStage[] = [
  { title: 'Full context retained', emphasis: false },
  { title: 'Re-processed every step', emphasis: false },
  { title: 'State grows with session', emphasis: true },
  { title: 'Cost grows with state', emphasis: true },
]

const avikrat: ColumnStage[] = [
  { title: 'Global prefill once', emphasis: false },
  { title: 'Compact persistent state', emphasis: true },
  { title: 'Local recent window', emphasis: false },
  { title: 'Bounded per-step work', emphasis: true },
]

function Column({
  heading,
  caption,
  stages,
}: {
  heading: string
  caption: string
  stages: ColumnStage[]
}) {
  return (
    <div className="flex-1">
      <h3 className="font-mono text-xs tracking-widest text-text-muted uppercase">{heading}</h3>
      <p className="mt-2 text-sm text-text-secondary">{caption}</p>
      <ol className="mt-5">
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <div
              className={`rounded-md border p-4 text-sm ${
                stage.emphasis
                  ? 'border-border-strong bg-surface-raised font-medium text-text-primary'
                  : 'border-border bg-surface text-text-secondary'
              }`}
            >
              {stage.title}
            </div>
            {index < stages.length - 1 ? <StageConnector direction="down" /> : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Structural comparison only. Growth is conveyed through border weight and
 * stage emphasis — there is no numeric axis, because no measurement exists.
 */
export function ComparisonDiagram() {
  return (
    <div
      role="img"
      aria-label="Comparison of traditional inference against AVIKRAT. Traditional inference retains full context and reprocesses it every step, so state and cost grow with the session. AVIKRAT performs a global prefill once and maintains a compact persistent state with a local recent window, keeping per-step work bounded."
      className="grid gap-8 md:grid-cols-2 md:gap-12"
    >
      <Column
        heading="Traditional inference"
        caption="Context is retained and revisited in full on every decoding step."
        stages={traditional}
      />
      <Column
        heading="AVIKRAT"
        caption="Context is processed once, then carried forward in bounded form."
        stages={avikrat}
      />
    </div>
  )
}
