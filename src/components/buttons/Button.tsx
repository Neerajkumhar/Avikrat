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
  primary: 'btn-solid',
  secondary:
    'border border-border-strong bg-white text-text-primary hover:bg-surface-sunken hover:border-text-primary',
  accent: 'btn-accent',
  ghost: 'text-text-secondary hover:bg-surface-sunken hover:text-text-primary',
  glass: 'btn-glass text-text-primary hover:bg-black/5',
  brand: 'btn-accent',
  outline: 'border border-border bg-transparent text-text-secondary hover:bg-surface-sunken hover:text-text-primary',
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