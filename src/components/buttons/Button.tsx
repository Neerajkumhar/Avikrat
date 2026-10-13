import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'brand' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  variant?: Variant
  size?: Size
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
  onClick?: () => void
  ariaLabel?: string
}

/*
 * Base radius and the active press are copied from HeroSection's buttons on
 * purpose: the hero's outline and solid buttons define how a button looks
 * here, and anything else reads as a second, competing component.
 */
const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  // Solid black, matching the lead CTA. Kept for the light pages.
  primary: 'bg-cta-ink text-white hover:bg-cta-ink-hover',
  secondary:
    'border border-neutral-300 bg-white text-neutral-900 hover:border-neutral-900 hover:bg-neutral-50',
  // White on #d32027 measures 5.24:1. Not on #e63946, which is only 4.17 —
  // that red is reserved for non-text marks.
  accent: 'bg-accent text-accent-contrast hover:bg-accent-hover',
  ghost: 'text-text-secondary hover:bg-surface-sunken hover:text-text-primary',
  // Dark-section pair, matched to the hero's own buttons so the closing CTA
  // and the opening one are literally the same control.
  brand:
    'bg-gradient-to-r from-[#55A6FF] to-[#8657FF] text-white hover:shadow-[0_0_40px_rgba(134,87,255,0.28)]',
  outline:
    'border border-white/20 bg-white/[0.02] text-white/80 hover:border-[#55A6FF]/60 hover:bg-white/[0.05] hover:text-white',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
}

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  // A link cannot be disabled, so `disabled` drops through to the <button>
  // branch rather than silently rendering something still clickable.
  if (to && !disabled) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href && !disabled) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </button>
  )
}