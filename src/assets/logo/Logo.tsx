interface LogoProps {
  className?: string
  imgClassName?: string
  invert?: boolean
}

/**
 * Brand logo mark and typography using /img/logo-optimized.svg.
 * Supports invert prop for dark backgrounds like the footer.
 */
export function Logo({ className = '', imgClassName = '', invert = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/img/logo-optimized.svg"
        alt="AVIKRAT — प्रज्ञाया नवीनं रूपम्"
        width={1600}
        height={227}
        className={`h-7 w-auto object-contain transition-opacity duration-150 hover:opacity-95 ${
          invert ? 'brightness-0 invert' : ''
        } ${imgClassName}`}
        loading="eager"
      />
    </div>
  )
}
