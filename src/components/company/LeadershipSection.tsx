import { isPublished, leadership, leadershipNote } from '../../data/leadership'
import { Section } from '../layout/Section'

export function FounderProfile({ profile }: { profile: Record<string, unknown> }) {
  return (
    <div className="glass-panel p-8 md:p-10">
      <div className="relative">
        <img
          src={profile.photo || '/img/logo.png'}
          alt={profile.photoAlt || 'Founder portrait'}
          width={1122}
          height={1402}
          className="w-full h-auto object-cover rounded-xl aspect-[4/5]"
          loading="eager"
        />
      </div>
      <div className="mt-6">
        <h3 className="font-display font-normal text-xl md:text-2xl leading-tight text-text-primary">
          {profile.name || 'Founder'}
        </h3>
        <p className="mt-1 font-mono text-xs tracking-widest text-text-muted uppercase">
          {profile.role}
        </p>
        {profile.bio && (
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">{profile.bio}</p>
        )}
        {profile.focus && (
          <p className="mt-3 font-mono text-xs text-accent">{profile.focus}</p>
        )}
        {profile.linkedin && (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            View LinkedIn profile →
          </a>
        )}
      </div>
    </div>
  )
}

export function LeadershipSection() {
  const ordered = [...leadership].sort((a, b) => a.order - b.order)
  const allPublished = ordered.every(isPublished)

  return (
    <Section tone="glass" id="founders" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            02 — Leadership
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          The people building AVIKRAT.
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          Meet the people leading the research, engineering, and development of AVIKRAT.
        </p>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-10 lg:gap-14">
          {ordered.map((profile) => (
            <div key={profile.id} className="min-w-0">
              <FounderProfile profile={profile} />
            </div>
          ))}
        </div>

        {!allPublished && (
          <p className="mt-12 max-w-[640px] border-t border-border pt-6 font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-text-muted uppercase">
            {leadershipNote}
          </p>
        )}
      </div>
    </Section>
  )
}
