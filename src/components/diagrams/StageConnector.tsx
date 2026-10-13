interface StageConnectorProps {
  direction: 'down' | 'right'
  /** Lets the caller hide one orientation at a breakpoint via CSS alone. */
  className?: string
}

/**
 * The stroke uses `--text-muted` (4.92:1) rather than `--border-strong`
 * (1.75:1) because this arrow is the diagram's only directional cue. At
 * 1.75:1 it fell below the 3:1 WCAG non-text minimum and was hard to see.
 */
export function StageConnector({ direction, className = '' }: StageConnectorProps) {
  const isDown = direction === 'down'

  return (
    <div
      className={`flex items-center justify-center ${isDown ? 'py-1' : 'px-1'} ${className}`}
      aria-hidden="true"
    >
      <svg
        width={isDown ? 16 : 40}
        height={isDown ? 24 : 16}
        viewBox={isDown ? '0 0 16 24' : '0 0 40 16'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={isDown ? 'M8 0 V20' : 'M0 8 H32'}
          stroke="currentColor"
          strokeWidth="1"
          className="text-text-muted"
        />
        <path
          d={isDown ? 'M4 17 L8 22 L12 17' : 'M29 4 L34 8 L29 12'}
          stroke="currentColor"
          strokeWidth="1"
          className="text-text-muted"
        />
      </svg>
    </div>
  )
}
