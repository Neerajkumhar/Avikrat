interface LogoProps {
  className?: string
  imgClassName?: string
  invert?: boolean
}

/**
 * Brand logo mark and typography using /img/logo.png.
 * Supports invert prop for dark backgrounds like the footer.
 */
export function Logo({ className = '', imgClassName = '', invert = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/img/logo.png"
        alt="AVIKRAT — प्रज्ञाया नवीनं रूपम्"
        width={6398}
        height={906}
        className={`h-7 w-auto object-contain transition-opacity duration-150 hover:opacity-95 ${
          invert ? 'brightness-0 invert' : ''
        } ${imgClassName}`}
        loading="eager"
      />
    </div>
  )
}
