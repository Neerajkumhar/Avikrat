interface PageHeaderProps {
  eyebrow: string
  title: string
  lede?: string
  as?: 'h1' | 'h2'
}

export function PageHeader({
  eyebrow,
  title,
  lede,
  as = 'h1',
}: PageHeaderProps) {
  const Heading = as
  return (
    <header className="max-w-3xl">
      <p className="eyebrow">
        {eyebrow}
      </p>
      <Heading className="font-display mt-6 text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.028em] text-balance sm:text-5xl">
        {title}
      </Heading>
      {lede ? (
        <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-text-secondary">{lede}</p>
      ) : null}
    </header>
  )
}