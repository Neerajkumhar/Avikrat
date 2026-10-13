interface FlowConnectorProps {
  /** Trailing label, e.g. "compressed". */
  label?: string
}

/**
 * Arrow between flow nodes, responsive in one component rather than two.
 *
 * Mobile stacks the arrow vertically; desktop lays it out horizontally. The
 * triangle points up in the source path, so it rotates 180deg to point down
 * when stacked and 90deg to point right when in a row.
 *
 * The travelling pulse is the only motion on the site. It encodes "state flows
 * this way" rather than decorating anything, which is the only reason it is
 * allowed to exist. It is applied via `motion-safe:` rather than left to the
 * global reduced-motion rule: that rule collapses the duration, which still
 * paints the animation once, whereas motion-safe never paints it at all.
 */
export function FlowConnector({ label }: FlowConnectorProps) {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center gap-1 px-1 py-1 md:flex-row md:gap-2 md:py-0"
    >
      <span className="h-5 w-px bg-border-strong md:h-px md:w-6" />

      {label ? (
        <span className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
          {label}
        </span>
      ) : null}

      <svg
        viewBox="0 0 10 10"
        fill="currentColor"
        className="h-2.5 w-2.5 text-border-strong rotate-180 motion-safe:animate-[avikrat-flow_2.4s_ease-in-out_infinite] md:rotate-90"
      >
        <path d="M5 0 L10 10 L0 10 Z" />
      </svg>
    </div>
  )
}
