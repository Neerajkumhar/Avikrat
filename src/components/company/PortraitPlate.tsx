import { COMPANY_SURFACE, FLOW_PULSE } from './companySurface'

interface PortraitPlateProps {
  /** Approved portrait path, e.g. '/img/leadership/name.jpg'. Null → linework plate. */
  photo?: string | null
  /** Required when `photo` is set. */
  alt?: string | null
  /** Caption strip along the bottom of the plate. */
  caption: string
  /** Aspect ratio utility, defaults to a 4:5 portrait. */
  aspectClass?: string
  className?: string
}

/**
 * A portrait plate.
 *
 * When an approved photograph exists it is rendered with a consistent crop and
 * the required alt text. When it does not, the plate falls back to a fine
 * architectural emblem — deliberately a technical drawing, never a synthetic
 * face — so the composition reads as a designed plate awaiting its portrait
 * rather than a broken image. No placeholder ever impersonates a person.
 */
export function PortraitPlate({
  photo,
  alt,
  caption,
  aspectClass = 'aspect-[4/5]',
  className = '',
}: PortraitPlateProps) {
  return (
    <figure
      className={`relative overflow-hidden rounded-sm border border-white/[0.1] ${aspectClass} ${className}`}
      style={{ backgroundColor: COMPANY_SURFACE.raised }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-size:40px_40px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${COMPANY_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${COMPANY_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />

      {photo ? (
        <img
          src={photo}
          alt={alt ?? ''}
          width={1122}
          height={1402}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <EmblemPlate />
      )}

      <RegistrationTicks />

      <figcaption
        className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-white/[0.1] bg-[#FFFFFF]/80 px-4 py-3 backdrop-blur-sm"
      >
        <span className="font-mono text-[8.5px] tracking-[0.22em] text-[#8A93AD] uppercase sm:text-[9px]">
          {caption}
        </span>
        <span aria-hidden="true" className="h-[5px] w-[5px] shrink-0 rotate-45" style={{ backgroundColor: COMPANY_SURFACE.accent }} />
      </figcaption>
    </figure>
  )
}

/** The fallback emblem: concentric geometry, spokes, and an orbiting node. */
function EmblemPlate() {
  return (
    <svg
      viewBox="0 0 400 500"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="cp-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071E3" />
          <stop offset="100%" stopColor="#0071E3" />
        </linearGradient>
        <radialGradient id="cp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071E3" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="235" r="118" fill="url(#cp-glow)" />

      {/* outer + inner hexagons */}
      <polygon
        points="310,235 255,139.7 145,139.7 90,235 145,330.3 255,330.3"
        fill="none"
        stroke="#D2D2D7"
        strokeWidth="1"
      />
      <polygon
        points="270,235 235,174.4 165,174.4 130,235 165,295.6 235,295.6"
        fill="none"
        stroke="#0071E333"
        strokeWidth="1"
      />

      {/* spokes */}
      <g stroke="#D2D2D7" strokeWidth="1">
        <line x1="200" y1="235" x2="310" y2="235" />
        <line x1="200" y1="235" x2="255" y2="139.7" />
        <line x1="200" y1="235" x2="145" y2="139.7" />
        <line x1="200" y1="235" x2="90" y2="235" />
        <line x1="200" y1="235" x2="145" y2="330.3" />
        <line x1="200" y1="235" x2="255" y2="330.3" />
      </g>

      {/* orbit + nodes */}
      <circle cx="200" cy="235" r="90" fill="none" stroke="#0071E340" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="200" cy="145" r="4" fill="#0071E3" />
      <circle cx="200" cy="145" r="4" fill="#0071E366" className={FLOW_PULSE} />
      <circle cx="278" cy="280" r="3.5" fill="#0071E399" />
      <circle cx="122" cy="280" r="3.5" fill="#0071E366" />

      {/* core */}
      <polygon points="200,213 219,235 200,257 181,235" fill="#F5F5F7" stroke="url(#cp-core)" strokeWidth="1.5" />
      <circle cx="200" cy="235" r="3" fill="#0071E3" />

      {/* baseline scan */}
      <line x1="70" y1="410" x2="330" y2="410" stroke="#D2D2D7" strokeWidth="1" />
      <line x1="70" y1="410" x2="200" y2="410" stroke="#0071E380" strokeWidth="1" className={FLOW_PULSE} />
    </svg>
  )
}

/** Fine corner registration marks — the plate reads as a technical drawing. */
function RegistrationTicks() {
  const tick = 'pointer-events-none absolute h-3 w-3 border-[#0071E3]/40'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-2">
      <span className={`${tick} top-0 left-0 border-t border-l`} />
      <span className={`${tick} top-0 right-0 border-t border-r`} />
      <span className={`${tick} bottom-0 left-0 border-b border-l`} />
      <span className={`${tick} bottom-0 right-0 border-b border-r`} />
    </div>
  )
}
