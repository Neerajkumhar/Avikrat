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
      <p className="font-mono text-xs tracking-widest text-accent uppercase">
        {eyebrow}
      </p>
      <Heading className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </Heading>
      {lede ? (
        <p className="mt-5 text-lg leading-relaxed text-text-secondary">{lede}</p>
      ) : null}
    </header>
  )
}