import { type ReactNode } from 'react'
import { Button } from '../buttons/Button'

interface TechCtaBrandProps {
  eyebrowTitle: string
  title: ReactNode
  lede: string
  primary: { to: string; label: string }
  secondary: { to: string; label: string }
  titleClassName?: string
}

export function TechCtaBrand({
  eyebrowTitle,
  title,
  lede,
  primary,
  secondary,
  titleClassName = 'text-3xl sm:text-5xl lg:text-[clamp(48px,6vw,76px)]',
}: TechCtaBrandProps) {
  return (
    <section className="relative isolate scroll-mt-20 overflow-hidden border-t border-border bg-surface-raised">
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
            <p className="font-mono text-[10px] tracking-[0.28em] text-accent uppercase">{eyebrowTitle}</p>
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
          </div>

          <h2 className={`font-display leading-[1.06] font-normal tracking-[-0.02em] ${titleClassName}`}>
            {title}
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-[1.7] text-text-secondary text-pretty sm:text-[15px]">{lede}</p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Button to={primary.to} variant="primary" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">{primary.label}</span>
            </Button>
            <Button to={secondary.to} variant="glass" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">{secondary.label}</span>
            </Button>
          </div>

          <div className="mx-auto mt-16 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="h-[5px] w-[5px] rounded-full bg-accent" />
            <span className="h-px flex-1 bg-border" />
          </div>
        </div>
      </div>
    </section>
  )
}
