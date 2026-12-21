/**
 * Small flat graphics in the site style: white/light-grey ground, ink
 * #1D1D1F, one blue #0071E3, thin lines, no gradients. Decorative only.
 */

export function StateFlowMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 120" role="img" aria-label="Diagram: new input updates one compact persistent state carried to the next turn" className={className}>
      <rect x="10" y="35" width="110" height="50" rx="10" fill="#F5F5F7" stroke="#D2D2D7" />
      <text x="65" y="65" textAnchor="middle" fontSize="14" fill="#1D1D1F">New input</text>
      <line x1="130" y1="60" x2="180" y2="60" stroke="#0071E3" strokeWidth="3" />
      <polygon points="180,60 164,52 164,68" fill="#0071E3" />
      <rect x="195" y="20" width="170" height="80" rx="12" fill="#0071E3" />
      <text x="280" y="55" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">Persistent</text>
      <text x="280" y="78" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">state</text>
      <line x1="375" y1="60" x2="425" y2="60" stroke="#0071E3" strokeWidth="3" />
      <polygon points="425,60 409,52 409,68" fill="#0071E3" />
      <rect x="440" y="35" width="110" height="50" rx="10" fill="#F5F5F7" stroke="#D2D2D7" />
      <text x="495" y="65" textAnchor="middle" fontSize="14" fill="#1D1D1F">Next turn</text>
    </svg>
  )
}

export function ComparisonBarsMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 150" role="img" aria-label="Conceptual bars: conventional memory grows with history, persistent state stays compact. Not measured data." className={className}>
      <text x="10" y="30" fontSize="13" fill="#6E6E73">Conventional - history grows</text>
      <rect x="10" y="42" width="120" height="16" rx="4" fill="#C7C7CC" />
      <rect x="10" y="42" width="300" height="16" rx="4" fill="none" stroke="#D2D2D7" strokeDasharray="5 5" />
      <text x="10" y="95" fontSize="13" fill="#0071E3">AVIKRAT - compact state</text>
      <rect x="10" y="107" width="120" height="16" rx="4" fill="#0071E3" />
      <text x="330" y="55" fontSize="12" fill="#6E6E73">conceptual, not measured</text>
    </svg>
  )
}

export function IconSheetFigure({
  src,
  alt,
  caption,
}: {
  src: string
  alt: string
  caption: string
}) {
  return (
    <figure className="mx-auto w-full max-w-[980px] px-6 py-14 sm:px-8 lg:px-12">
      <div className="rounded-[24px] border border-border bg-[#F5F5F7] p-4 sm:p-8">
      <img
        src={src}
        alt={alt}
        width={1600}
        height={520}
        loading="lazy"
        decoding="async"
        className="w-full"
      />
      </div>
      <figcaption className="mt-3 text-[12px] text-text-muted">{caption}</figcaption>
    </figure>
  )
}

/** Small mono eyebrow with a short blue rule, shared by editorial sections. */
export function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>
}

/**
 * State-block strip: a row of history blocks collapsing into one compact
 * state block. Used sparingly as a section separator.
 */
export function StateBlockStrip({ className = '' }: { className?: string }) {
  const blocks = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <svg
      viewBox="0 0 720 36"
      role="img"
      aria-label="History blocks carried forward as one compact persistent state"
      className={className}
    >
      {blocks.map((i) => (
        <rect
          key={i}
          x={10 + i * 44}
          y={8}
          width={34}
          height={20}
          rx={4}
          fill="#F5F5F7"
          stroke="#D2D2D7"
        />
      ))}
      <line x1={372} y1={18} x2={428} y2={18} stroke="#0071E3" strokeWidth={2} />
      <polygon points="428,18 414,11 414,25" fill="#0071E3" />
      <rect x={440} y={4} width={150} height={28} rx={7} fill="#0071E3" />
      <text x={515} y={22} textAnchor="middle" fontSize={12} fontWeight={600} fill="#FFFFFF">
        Persistent state
      </text>
      <line x1={602} y1={18} x2={700} y2={18} stroke="#D2D2D7" strokeWidth={2} />
    </svg>
  )
}
