import type { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="rounded-[24px] border border-border bg-white p-7 shadow-[0_1px_2px_rgba(29,29,31,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_32px_rgba(29,29,31,0.08)]">
      <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#0071E3]/[0.08] text-accent">
        {icon}
      </div>
      <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.01em] text-text-primary">{title}</h3>
      <p className="mt-2 text-[15px] leading-[1.65] text-text-secondary">{description}</p>
    </article>
  )
}