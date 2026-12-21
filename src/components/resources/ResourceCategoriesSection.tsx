import { Link } from 'react-router-dom'
import { TechSectionShell } from '../technology/TechSectionShell'
import { RESOURCES_SURFACE, FLOW_PULSE } from './resourcesSurface'
import { resourceCategories, type ResourceCategory } from '../../data/resources'

/** Deliberately uneven column spans so the grid reads as an editorial map. */
const SPANS: Record<ResourceCategory, string> = {
  technology: 'lg:col-span-7',
  research: 'lg:col-span-5',
  benchmarks: 'lg:col-span-5',
  models: 'lg:col-span-7',
  solutions: 'lg:col-span-6',
  company: 'lg:col-span-6',
}

/**
 * 02 — Browse by area.
 *
 * The six resource areas as one hairline grid, with uneven spans so it reads as
 * a map rather than six identical cards. Five areas are single links; Models &
 * Demonstrations carries a second, explicit route to the Qwen3-1.7B
 * demonstration, so it is the one panel that is not itself a link.
 */
export function ResourceCategoriesSection() {
  return (
    <TechSectionShell
      id="areas"
      index="02"
      label="Browse by area"
      title="Six ways into the work."
      lede="Every resource belongs to one area. Choose an area to see its place on the site, or search the full index above."
      surface={RESOURCES_SURFACE}
    >
      <div className="grid gap-px overflow-hidden border border-border bg-[#F5F5F7] lg:grid-cols-12">
        {resourceCategories.map((c) =>
          c.id === 'models' ? (
            <ModelsPanel
              key={c.id}
              index={c.index}
              label={c.label}
              description={c.description}
              href={c.href}
              span={SPANS[c.id]}
            />
          ) : (
            <Link
              key={c.id}
              to={c.href}
              className={`group flex flex-col justify-between gap-10 bg-[#F5F5F7] p-8 transition-colors duration-200 hover:bg-[#F5F5F7] focus-visible:bg-[#F5F5F7] sm:p-10 ${SPANS[c.id]}`}
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#6E6E73] uppercase">
                  {c.index}
                </p>
                <h3 className="mt-4 font-display text-2xl leading-tight font-normal tracking-[-0.02em] text-[#1D1D1F] text-balance transition-colors duration-200 group-hover:text-[#0071E3]">
                  {c.label}
                </h3>
                <p className="mt-4 max-w-[420px] text-sm leading-[1.7] text-[#555555] text-pretty">
                  {c.description}
                </p>

                {c.id === 'technology' ? <StateShiftGlyph /> : null}
              </div>

              <OpenArrow />
            </Link>
          ),
        )}
      </div>
    </TechSectionShell>
  )
}

interface ModelsPanelProps {
  index: string
  label: string
  description: string
  href: string
  span: string
}

function ModelsPanel({ index, label, description, href, span }: ModelsPanelProps) {
  return (
    <div className={`flex flex-col justify-between gap-10 bg-[#F5F5F7] p-8 sm:p-10 ${span}`}>
      <div>
        <p className="font-mono text-[10px] tracking-[0.22em] text-[#6E6E73] uppercase">
          {index}
        </p>
        <h3 className="mt-4 font-display text-2xl leading-tight font-normal tracking-[-0.02em] text-[#1D1D1F] text-balance">
          {label}
        </h3>
        <p className="mt-4 max-w-[440px] text-sm leading-[1.7] text-[#555555] text-pretty">
          {description}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <Link
          to={href}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#0071E3] uppercase transition-colors duration-150 hover:text-[#0071E3]"
        >
          Model overview
          <ArrowIcon />
        </Link>
        <Link
          to="/models/qwen3-1.7b"
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#0071E3] uppercase transition-colors duration-150 hover:text-[#0071E3]"
        >
          Qwen3-1.7B × AVIKRAT
          <ArrowIcon />
        </Link>
      </div>
    </div>
  )
}

/** A three-step glyph echoing the architecture's spine: context → state → token. */
function StateShiftGlyph() {
  const steps = ['Context', 'State', 'Token']
  return (
    <div className="mt-8 flex items-center gap-3" aria-hidden="true">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-3">
          <span className="border border-white/[0.12] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-[#86868B] uppercase">
            {s}
          </span>
          {i < steps.length - 1 ? (
            <span
              className={`h-px w-6 ${FLOW_PULSE}`}
              style={{ backgroundColor: `${RESOURCES_SURFACE.accent}99` }}
            />
          ) : null}
        </div>
      ))}
    </div>
  )
}

function OpenArrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#6E6E73] uppercase transition-colors duration-200 group-hover:text-[#0071E3]"
    >
      Open
      <ArrowIcon />
    </span>
  )
}

function ArrowIcon() {
  return (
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
  )
}
