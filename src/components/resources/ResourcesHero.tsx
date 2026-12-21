import { Button } from '../buttons/Button'
import { RESOURCES_SURFACE } from './resourcesSurface'

/**
 * Hero — "AVIKRAT / Resources".
 *
 * The headline frames the library as a body of thinking rather than a file
 * store: "Explore the thinking behind inference." The right-hand instrument is
 * an index of the site's six resource areas, drawn as a rising catalogue — the
 * shape of the hub the page below it actually is, not a decorative graphic.
 */
export function ResourcesHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: RESOURCES_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${RESOURCES_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${RESOURCES_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(57,143,255,0.14),rgba(134,87,255,0.07)_55%,transparent_72%)] sm:-right-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[5px] w-[5px]"
            style={{
              backgroundColor: RESOURCES_SURFACE.accent,
              boxShadow: `0 0 12px ${RESOURCES_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / Resources
          </p>
        </div>

        <h1 className="mt-8 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.9rem,8.4vw,2.7rem)] text-[#F7F8FF] text-balance sm:text-[clamp(2.4rem,6.4vw,3.6rem)] lg:text-[clamp(46px,4.4vw,64px)]">
          Explore the thinking behind{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            inference.
          </span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              Guides, glossary and research notes — a central index of AVIKRAT&apos;s
              technical material: architecture, research, benchmarks, and demonstrations.
            </p>

            <p className="mt-5 max-w-[600px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              Every entry routes to the page where a subject is actually
              explained. No papers, reports, or downloads are published yet, so
              nothing here pretends to be one.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="brand" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore Technology
                </span>
              </Button>
              <Button to="/benchmarks" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  View Benchmarks
                </span>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px]"
                style={{ backgroundColor: RESOURCES_SURFACE.accent }}
              />
              <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
                A navigational index · not a document library
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResourceIndexInstrument />
          </div>
        </div>
      </div>
    </section>
  )
}

const INDEX_ROWS = [
  { index: '01', label: 'Technology & Architecture' },
  { index: '02', label: 'Research' },
  { index: '03', label: 'Benchmarks & Evaluation' },
  { index: '04', label: 'Models & Demonstrations' },
  { index: '05', label: 'Solutions & Applications' },
  { index: '06', label: 'Company & Team' },
] as const

/**
 * The hero instrument: the six resource areas as a numbered catalogue. A single
 * accent node per row and a hairline rail carry the eye down the index; the row
 * widths shorten as they descend, so the block reads as a list being drawn
 * rather than a table being filled.
 */
function ResourceIndexInstrument() {
  return (
    <div
      role="img"
      aria-label="Index of six resource areas: Technology and Architecture, Research, Benchmarks and Evaluation, Models and Demonstrations, Solutions and Applications, and Company and Team."
      className="mx-auto w-full max-w-[500px] border border-white/[0.08] bg-[#0A0E1C]/70 p-6 sm:p-7"
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
        <span className="font-mono text-[9px] tracking-[0.22em] text-[#6C7A99] uppercase">
          Resource index
        </span>
        <span className="font-mono text-[9px] tracking-[0.22em] text-[#9FB3FF] uppercase">
          06 areas
        </span>
      </div>

      <ul className="mt-5 space-y-3.5">
        {INDEX_ROWS.map((row, i) => (
          <li key={row.index} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px] shrink-0"
              style={{
                backgroundColor: RESOURCES_SURFACE.accent,
                opacity: 0.35 + (i / INDEX_ROWS.length) * 0.65,
              }}
            />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#5D6784]">
              {row.index}
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1"
              style={{
                background: `linear-gradient(to right, ${RESOURCES_SURFACE.border}, transparent)`,
              }}
            />
            <span className="text-right text-[12px] leading-tight text-[#C4CBE0] sm:text-[13px]">
              {row.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
        <span
          aria-hidden="true"
          className="h-px flex-1"
          style={{ backgroundColor: `${RESOURCES_SURFACE.accent}59` }}
        />
        <span className="font-mono text-[8px] tracking-[0.2em] text-[#5D6784] uppercase">
          Every entry links to a live page
        </span>
      </div>
    </div>
  )
}
