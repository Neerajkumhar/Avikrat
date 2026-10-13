import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { TechSectionShell } from '../technology/TechSectionShell'
import { Button } from '../buttons/Button'
import { RESOURCES_SURFACE, FLOW_PULSE } from './resourcesSurface'
import {
  resourceLibrary,
  resourceCategoryLabels,
  resourceTypeLabels,
  type ResourceCategory,
  type ResourceType,
} from '../../data/resources'

type CategoryFilter = ResourceCategory | 'all'
type TypeFilter = ResourceType | 'all'

const TYPE_ORDER: ResourceType[] = [
  'overview',
  'documentation',
  'research',
  'benchmark',
  'model',
  'demonstration',
  'reference',
]

const AREA_ORDER: ResourceCategory[] = [
  'technology',
  'research',
  'benchmarks',
  'models',
  'solutions',
  'company',
]

/**
 * 01 — Resource library.
 *
 * The working hub of the page: one search field and two filter groups over
 * `resourceLibrary`. Filtering is entirely client-side and instant, with the
 * live result count announced and a real empty state that offers a way back.
 * Every row is a link to where the subject is explained; `type` is a property of
 * the entry, never a claim that a file exists.
 */
export function ResourceExplorerSection() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [type, setType] = useState<TypeFilter>('all')

  const availableTypes = useMemo(
    () => TYPE_ORDER.filter((t) => resourceLibrary.some((r) => r.type === t)),
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()

    return resourceLibrary.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (type !== 'all' && item.type !== type) return false
      if (!q) return true

      const haystack = [
        item.title,
        item.description,
        resourceCategoryLabels[item.category],
        resourceTypeLabels[item.type],
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [query, category, type])

  const hasFilters = query.trim() !== '' || category !== 'all' || type !== 'all'

  function clearFilters() {
    setQuery('')
    setCategory('all')
    setType('all')
  }

  return (
    <TechSectionShell
      id="library"
      index="01"
      label="Resource library"
      title="Search the index."
      lede="One index across the whole site. Search by subject, or narrow by area and material type — every result opens the page where that subject lives."
      tone="raised"
      surface={RESOURCES_SURFACE}
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:max-w-[320px]">
            <label
              htmlFor="resource-search"
              className="font-mono text-[10px] tracking-[0.22em] text-[#9FB3FF] uppercase"
            >
              Search resources
            </label>
            <div className="relative mt-3">
              <input
                id="resource-search"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. context, benchmark, qwen3"
                className="w-full border border-white/[0.12] bg-[#0A0E1C] px-4 py-3 font-mono text-[12px] tracking-[0.05em] text-[#E8EBFF] placeholder:text-[#5D6784]"
              />
            </div>

            <div
              role="group"
              aria-label="Filter by area"
              className="mt-8 border-t border-white/[0.06] pt-6"
            >
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FB3FF] uppercase">
                Area
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip active={category === 'all'} onClick={() => setCategory('all')}>
                  All areas
                </Chip>
                {AREA_ORDER.map((c) => (
                  <Chip
                    key={c}
                    active={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {resourceCategoryLabels[c]}
                  </Chip>
                ))}
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter by material type"
              className="mt-8 border-t border-white/[0.06] pt-6"
            >
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FB3FF] uppercase">
                Type
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip active={type === 'all'} onClick={() => setType('all')}>
                  All types
                </Chip>
                {availableTypes.map((t) => (
                  <Chip key={t} active={type === t} onClick={() => setType(t)}>
                    {resourceTypeLabels[t]}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
            <p
              role="status"
              aria-live="polite"
              className="font-mono text-[10px] tracking-[0.18em] text-[#5D6784] uppercase"
            >
              {filtered.length} {filtered.length === 1 ? 'resource' : 'resources'}
              {hasFilters ? ` · of ${resourceLibrary.length}` : ''}
            </p>

            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="font-mono text-[10px] tracking-[0.18em] text-[#9FB3FF] uppercase transition-colors duration-150 hover:text-[#CBD8FF]"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          {filtered.length > 0 ? (
            <ul className="mt-1">
              {filtered.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.href}
                    className="group grid gap-3 border-b border-white/[0.06] py-6 transition-colors duration-200 hover:bg-white/[0.02] focus-visible:bg-white/[0.03] sm:grid-cols-12 sm:gap-6 sm:px-3"
                  >
                    <div className="sm:col-span-5">
                      <p className="font-mono text-[9px] tracking-[0.18em] text-[#6C7A99] uppercase">
                        {resourceCategoryLabels[item.category]} · {resourceTypeLabels[item.type]}
                      </p>
                      <h3 className="mt-2 font-display text-lg leading-snug font-normal tracking-[-0.01em] text-[#F7F8FF] text-balance transition-colors duration-200 group-hover:text-[#9FB3FF]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="sm:col-span-7">
                      <p className="max-w-[520px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                        {item.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase transition-colors duration-200 group-hover:text-[#9FB3FF]"
                      >
                        Open
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                          fill="none"
                        >
                          <path
                            d="M2 8h11M9 4l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 flex flex-col items-start gap-5 border border-dashed border-white/[0.14] bg-white/[0.02] p-8 sm:p-10">
              <span
                aria-hidden="true"
                className={`h-[5px] w-[5px] ${FLOW_PULSE}`}
                style={{ backgroundColor: RESOURCES_SURFACE.accent }}
              />
              <p className="font-display text-2xl leading-tight font-normal tracking-[-0.02em] text-[#F7F8FF]">
                No resources match.
              </p>
              <p className="max-w-[440px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                Nothing in the index matches
                {query.trim() ? ` “${query.trim()}”` : ' these filters'}. Try a
                broader term, choose a different area, or clear the filters to see
                all {resourceLibrary.length} entries.
              </p>
              <Button variant="outline" size="sm" onClick={clearFilters}>
                <span className="font-display text-[11px] tracking-[0.2em] uppercase">
                  Clear filters
                </span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </TechSectionShell>
  )
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors duration-150 ${
        active
          ? 'border-[#398BFF] bg-[#398BFF]/12 text-[#CBD8FF]'
          : 'border-white/[0.12] bg-white/[0.02] text-[#8C97B4] hover:border-white/25 hover:text-[#C4CBE0]'
      }`}
    >
      {children}
    </button>
  )
}
