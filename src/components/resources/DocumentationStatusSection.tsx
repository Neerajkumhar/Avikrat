import { TechSectionShell } from '../technology/TechSectionShell'
import { RESOURCES_SURFACE } from './resourcesSurface'

const MATERIALS = [
  {
    title: 'Architecture notes',
    body: 'A written specification of the persistent-state architecture and its components.',
  },
  {
    title: 'Benchmark methodology',
    body: 'The full method behind the benchmark suite, published alongside the first results.',
  },
  {
    title: 'Evaluation reports',
    body: 'Results and analysis, published only once measurements are verified.',
  },
  {
    title: 'Model cards',
    body: 'Per-model documentation for each open-weight base AVIKRAT is applied to.',
  },
] as const

/**
 * 03 — Documentation & downloads.
 *
 * There are no documents in this repository — no papers, reports, model cards,
 * media kits, or downloadable files — so the section says exactly that. It lists
 * the kinds of material that will be published, each explicitly marked "Not yet
 * published", rather than offering a download that does not exist.
 */
export function DocumentationStatusSection() {
  return (
    <TechSectionShell
      id="documentation"
      index="03"
      label="Documentation & downloads"
      title="Published when it is validated."
      tone="raised"
      surface={RESOURCES_SURFACE}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="max-w-[480px] border-l border-[#398BFF]/50 pl-5 text-[15px] leading-[1.75] text-[#C4CBE0] text-pretty">
            Technical documentation and downloads will be published here as the
            research is validated. No papers, reports, model cards, or files are
            available yet.
          </p>
          <p className="mt-6 max-w-[440px] font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-[#5D6784] uppercase">
            No download is offered on this page, because no document exists yet.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-white/[0.06]">
            {MATERIALS.map((m) => (
              <li
                key={m.title}
                className="flex flex-col gap-2 border-b border-white/[0.06] py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="font-display text-lg leading-snug font-normal tracking-[-0.01em] text-[#F7F8FF]">
                    {m.title}
                  </h3>
                  <p className="mt-2 max-w-[440px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                    {m.body}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-sm border border-[#242A40] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#6C7A99] uppercase">
                  Not yet published
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TechSectionShell>
  )
}
