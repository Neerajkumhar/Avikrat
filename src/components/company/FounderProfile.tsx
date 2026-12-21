import { ExternalLink, Globe } from 'lucide-react'
import { isPublished, type LeaderProfile } from '../../data/leadership'
import { PortraitPlate } from './PortraitPlate'
import { COMPANY_SURFACE } from './companySurface'

interface FounderProfileProps {
  profile: LeaderProfile
  /** Portrait aspect ratio — varied per slot for editorial asymmetry. */
  aspectClass?: string
}

/**
 * A single leadership profile.
 *
 * Renders the full editorial treatment when a profile is verified and published
 * (name + approved portrait present). Otherwise it renders an honest pending
 * state: the same designed plate and typographic structure, but every
 * unverified field replaced by a clearly-labelled placeholder — never an
 * invented name, biography, or link.
 */
export function FounderProfile({ profile, aspectClass = 'aspect-[4/5]' }: FounderProfileProps) {
  const published = isPublished(profile)

  const links: { key: string; href: string; aria: string; text: string; Icon: typeof ExternalLink }[] = []
  if (profile.linkedin && profile.name) {
    links.push({
      key: 'linkedin',
      href: profile.linkedin,
      aria: `View ${profile.name}'s LinkedIn profile`,
      text: 'LinkedIn',
      Icon: ExternalLink,
    })
  }
  if (profile.website && profile.name) {
    links.push({
      key: 'website',
      href: profile.website,
      aria: `View ${profile.name}'s website`,
      text: 'Website',
      Icon: Globe,
    })
  }
  for (const social of profile.socials) {
    links.push({
      key: `${social.platform}-${social.href}`,
      href: social.href,
      aria: social.label,
      text: social.platform,
      Icon: ExternalLink,
    })
  }

  return (
    <article className="flex min-w-0 flex-col">
      <PortraitPlate
        photo={profile.photo}
        alt={profile.photoAlt}
        caption={published ? `${profile.name} · ${profile.role}` : 'Portrait pending publication'}
        aspectClass={aspectClass}
      />

      <div className="mt-6">
        <p className="font-mono text-[10px] tracking-[0.24em] uppercase" style={{ color: COMPANY_SURFACE.accent }}>
          {profile.role}
        </p>

        {published && profile.name ? (
          <h3 className="mt-2 font-display text-[clamp(1.5rem,3vw,1.9rem)] leading-tight tracking-[-0.01em] text-[#F7F8FF]">
            {profile.name}
          </h3>
        ) : (
          <h3 className="mt-3 border-b border-dashed border-white/20 pb-2 font-mono text-[11px] tracking-[0.2em] text-[#5D6784] uppercase">
            Name pending publication
          </h3>
        )}

        {profile.focus ? (
          <p className="mt-3 text-sm text-[#9FB3FF]">{profile.focus}</p>
        ) : null}

        {profile.background ? (
          <p className="mt-3 text-sm leading-relaxed text-[#A1A9BF]">{profile.background}</p>
        ) : null}

        {published ? (
          profile.bio ? (
            <p className="mt-4 max-w-[520px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              {profile.bio}
            </p>
          ) : null
        ) : (
          <p className="mt-4 max-w-[520px] text-sm leading-[1.75] text-[#5D6784] text-pretty">
            Biography pending verification and publication.
          </p>
        )}

        {links.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-4">
            {links.map(({ key, href, aria, text, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={aria}
                  className="inline-flex items-center gap-2 text-[#9FB3FF] underline-offset-4 transition-colors hover:text-[#F7F8FF] hover:underline"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-[#5D6784] uppercase">
            Profile links pending verification
          </p>
        )}
      </div>
    </article>
  )
}
