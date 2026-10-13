import { StageConnector } from './StageConnector'

interface ProcessFlowProps {
  steps: { title: string; description: string }[]
}

export function ProcessFlow({ steps }: ProcessFlowProps) {
  return (
    <ol className="grid gap-0 md:grid-cols-3 md:gap-6">
      {steps.map((step, index) => (
        <li key={step.title}>
          <div className="rounded-md border border-border bg-surface p-5">
            <span className="font-mono text-xs text-text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-1 text-sm font-semibold text-text-primary">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {step.description}
            </p>
          </div>
          {/* A right arrow after the last column of a row points at nothing,
              so it is suppressed. The `3` must track `md:grid-cols-3`. */}
          {index < steps.length - 1 ? (
            <>
              <StageConnector direction="down" className="md:hidden" />
              <StageConnector
                direction="right"
                className={index % 3 === 2 ? 'hidden' : 'hidden md:flex'}
              />
            </>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
