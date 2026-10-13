interface StageRowProps {
  /** Two-digit index, e.g. "01". */
  index: string
  title: string
  body?: string
}

/**
 * Numbered stage in a sequence. Used for the architecture pipeline and the
 * roadmap, so both read as the same visual vocabulary rather than two
 * unrelated lists.
 */
export function StageRow({ index, title, body }: StageRowProps) {
  return (
    <li className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 py-5 sm:grid-cols-[auto_1fr]">
      <span className="font-mono text-xs text-accent tabular-nums">{index}</span>

      <div>
        <p className="text-base font-medium text-text-primary">{title}</p>
        {body ? (
          <p className="mt-1.5 text-sm leading-relaxed text-text-secondary text-pretty">
            {body}
          </p>
        ) : null}
      </div>
    </li>
  )
}

interface StageRowListProps {
  stages: { index: string; title: string; body?: string }[]
  /** Accessible description of the whole sequence. */
  label: string
}

export function StageRowList({ stages, label }: StageRowListProps) {
  return (
    <ol aria-label={label} className="divide-y divide-border-subtle">
      {stages.map((stage) => (
        <StageRow key={stage.index} {...stage} />
      ))}
    </ol>
  )
}
