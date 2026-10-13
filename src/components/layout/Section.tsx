import type { ReactNode } from 'react'
import { Container } from './Container'

interface SectionProps {
  children: ReactNode
  tone?: 'default' | 'sunken' | 'raised'
  id?: string
  className?: string
}

const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
  default: '',
  sunken: 'bg-surface-sunken',
  raised: 'bg-surface-raised',
}

export function Section({
  children,
  tone = 'default',
  id,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-14 md:py-20 lg:py-section ${toneClasses[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}