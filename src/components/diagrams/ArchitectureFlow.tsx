import { StageConnector } from './StageConnector'

interface Stage {
  title: string
  body: string
}

const stages: Stage[] = [
  {
    title: 'Long context',
    body: 'Accumulated history and current context enter the session.',
  },
  {
    title: 'Global prefill',
    body: 'The full session is processed once, up front.',
  },
  {
    title: 'Compact persistent state',
    body: 'History is compressed into bounded state instead of being retained in full.',
  },
  {
    title: 'Local recent window',
    body: 'A small recent window carries immediate detail alongside the persistent state.',
  },
  {
    title: 'Efficient inference',
    body: 'Each decoding step works against bounded state rather than the whole session.',
  },
  {
    title: 'Next token',
    body: 'A token is produced, and the cycle repeats without state growing unbounded.',
  },
]

export function ArchitectureFlow() {
  return (
    <div
      role="img"
      aria-label="AVIKRAT inference pipeline: long context flows into a global prefill, which produces a compact persistent state paired with a local recent window, feeding efficient inference that emits the next token."
    >
<ol className="mx-auto flex max-w-5xl flex-col gap-0 md:flex-row">
        {stages.map((stage, index) => (
          <li key={stage.title} className="flex flex-1 flex-col">
            <div className="w-full flex-1 rounded-md border border-border bg-surface p-4">
              <span className="font-mono text-xs text-text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-1 text-sm font-semibold text-text-primary">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{stage.body}</p>
            </div>
            {index < stages.length - 1 ? (
              <>
                <StageConnector direction="down" className="md:hidden" />
                <StageConnector direction="right" className="hidden md:flex" />
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}
