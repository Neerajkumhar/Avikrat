import type { InternProfile } from '../../data/interns'

interface InternIdCardProps {
  intern: InternProfile
}

export function InternIdCard({ intern }: InternIdCardProps) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-navy-border bg-navy-900 p-6 transition-colors hover:border-navy-border-strong sm:p-7">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-accent-mark via-navy-accent to-transparent"
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="font-mono text-[10px] tracking-[0.2em] text-navy-ink-3 uppercase">
          AVIKRAT / Intern ID
        </p>
        <span className="shrink-0 rounded-sm border border-navy-border-strong px-2 py-1 font-mono text-[10px] tracking-wide text-navy-accent-bright uppercase">
          {intern.role}
        </span>
      </div>

      <div className="mt-7 flex items-center gap-5">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-sm border border-navy-border bg-white p-2 sm:h-24 sm:w-24">
          <img
            src={intern.logo}
            alt={intern.logoAlt}
            width={96}
            height={96}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-2xl leading-tight tracking-tight text-navy-ink sm:text-[28px]">
            {intern.name}
          </h2>
          <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-navy-ink-3 uppercase">
            {intern.university}
          </p>
        </div>
      </div>

      <dl className="mt-7 grid gap-5 border-t border-navy-border pt-6 sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[10px] tracking-[0.18em] text-navy-ink-3 uppercase">
            Branch
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-navy-ink">{intern.branch}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] tracking-[0.18em] text-navy-ink-3 uppercase">
            Year
          </dt>
          <dd className="mt-2 text-sm text-navy-ink">{intern.year}</dd>
        </div>
      </dl>

      <p className="mt-6 border-t border-navy-border pt-6 text-sm leading-relaxed text-navy-ink-2">
        {intern.description}
      </p>
    </article>
  )
}
