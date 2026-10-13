import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'
import { resources } from '../../data/resources'
import type { DataStatus } from '../../types'

const KIND_LABEL: Record<string, string> = {
  paper: 'Paper',
  note: 'Note',
  documentation: 'Documentation',
  link: 'Link',
}

/** Drafts, not publications — the labels stay honest about their state. */
function draftStatus(status: DataStatus): string {
  if (status === 'research') return 'Proof of concept'
  return 'In preparation'
}

/**
 * Section 07 — documentation.
 *
 * There are no published papers, reports, or citations in the repository, so the
 * section says exactly that rather than inventing an index. The draft materials
 * that do exist in the project data are listed as works in preparation, with
 * their real titles, descriptions, and state — and deliberately no download
 * links, because none are published yet.
 */
export function ResearchNotesSection() {
  return (
    <TechSectionShell
      id="notes"
      index="07"
      label="Research notes"
      title="Document the work."
      titleClassName="text-[clamp(1.6rem,5.6vw,3.7rem)]! sm:text-[clamp(2.2rem,5vw,3.5rem)]! lg:text-[clamp(44px,3.8vw,56px)]!"
      surface={RESEARCH_SURFACE}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
        <p className="max-w-[560px] border-l border-[#398BFF]/50 pl-5 text-[15px] leading-[1.75] text-[#C4CBE0] text-pretty lg:col-span-7">
          Research documentation and validated findings will be published here as
          they become available. No papers, reports, or citations are published
          yet.
        </p>
        <p className="max-w-[420px] font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-[#5D6784] uppercase lg:col-span-5">
          Nothing below is a publication. These are drafts in preparation, with
          no download links.
        </p>
      </div>

      <h3 className="mt-14 flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-[#9FB3FF] uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-[#398BFF]/50" />
        In preparation
      </h3>

      <ul className="mt-8 border-t border-white/[0.06]">
        {resources.map((entry) => (
          <li
            key={entry.id}
            className="grid gap-3 border-b border-white/[0.06] py-7 sm:grid-cols-12 sm:gap-8"
          >
            <div className="sm:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#5D6784] uppercase">
                {KIND_LABEL[entry.kind] ?? entry.kind}
              </p>
              <h4 className="mt-2 font-display text-lg leading-snug font-normal tracking-[-0.01em] text-[#F7F8FF] text-balance">
                {entry.title}
              </h4>
            </div>
            <div className="sm:col-span-7">
              <p className="max-w-[520px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
                {entry.description}
              </p>
              <span className="mt-4 inline-flex items-center rounded-sm border border-[#242A40] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#6C7A99] uppercase">
                {draftStatus(entry.status)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </TechSectionShell>
  )
}
