import { TechSectionShell } from '../technology/TechSectionShell'
import { isPublished, leadership, leadershipNote } from '../../data/leadership'
import { FounderProfile } from './FounderProfile'
import { COMPANY_SURFACE } from './companySurface'

/**
 * 02 — Leadership.
 *
 * Two portrait panels in a balanced, slightly asymmetric grid. Content is
 * driven entirely by `src/data/leadership.ts`; while verified names, portraits,
 * and profiles are absent the section renders honest pending states rather than
 * invented people. The `founders` anchor is the hero CTA's scroll target.
 */
export function LeadershipSection() {
  const ordered = [...leadership].sort((a, b) => a.order - b.order)
  const allPublished = ordered.every(isPublished)

  return (
    <TechSectionShell
      id="founders"
      index="02"
      label="Leadership"
      title="The people building AVIKRAT."
      lede="Meet the people leading the research, engineering, and development of AVIKRAT."
      tone="raised"
      surface={COMPANY_SURFACE}
    >
      <div className="grid gap-12 sm:grid-cols-2 sm:gap-10 lg:gap-14">
        {ordered.map((profile, i) => (
          <div key={profile.id} className={i === 1 ? 'min-w-0 lg:mt-16' : 'min-w-0'}>
            <FounderProfile profile={profile} aspectClass={i === 0 ? 'aspect-[4/5]' : 'aspect-[3/4]'} />
          </div>
        ))}
      </div>

      {allPublished ? null : (
        <p className="mt-12 max-w-[640px] border-t border-white/[0.08] pt-6 font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-[#5D6784] uppercase">
          {leadershipNote}
        </p>
      )}
    </TechSectionShell>
  )
}
