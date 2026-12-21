import type { ReactNode } from 'react'
import { Container } from './Container'

interface SectionProps {
  children: ReactNode
  tone?: 'default' | 'sunken' | 'raised' | 'glass'
  id?: string
  className?: string
}

const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
  default: 'bg-white',
  sunken: 'bg-surface-sunken',
  raised: 'bg-surface-raised',
  glass: 'bg-white',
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
      className={`py-20 md:py-28 lg:py-32 ${toneClasses[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}