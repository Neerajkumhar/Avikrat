import type { ReactNode } from 'react'

interface FlowNodeProps {
  children: ReactNode
  /** Two-digit index shown above the title. */
  index?: string
  title: string
  body?: string
  /** Highlighted node — the one the section is actually arguing for. */
  emphasis?: boolean
}

/**
 * One box in an inference diagram.
 *
 * Borders are `subtle` (decorative) because a flow diagram's boxes are
 * explained by their text and order, not by an outline the user has to see to
 * operate anything. `emphasis` promotes to `strong` because that node does
 * carry meaning.
 */
export function FlowNode({
  children,
  index,
  title,
  body,
  emphasis = false,
}: FlowNodeProps) {
  return (
    <div
      className={`rounded-md border bg-surface p-4 ${
        emphasis ? 'border-border-strong' : 'border-border'
      }`}
    >
      {index ? (
        <span className="font-mono text-xs text-accent">{index}</span>
      ) : null}

      <p
        className={`mt-2 text-sm font-medium ${
          emphasis ? 'text-text-primary' : 'text-text-primary'
        }`}
      >
        {title}
      </p>

      {body ? (
        <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{body}</p>
      ) : null}

      {children}
    </div>
  )
}
