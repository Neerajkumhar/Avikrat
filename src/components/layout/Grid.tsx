import type { ReactNode } from 'react'

interface GridProps {
  children: ReactNode
  cols?: 2 | 3 | 4
  className?: string
}

const colsClasses: Record<NonNullable<GridProps['cols']>, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

export function Grid({ children, cols = 3, className = '' }: GridProps) {
  return (
    <div className={`grid grid-cols-1 gap-6 ${colsClasses[cols]} ${className}`}>
      {children}
    </div>
  )
}