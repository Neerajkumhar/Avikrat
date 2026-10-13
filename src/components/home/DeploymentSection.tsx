import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { SectionShell } from './SectionShell'

/**
 * Deployment specification. Every value is either a factual attribute of the
 * existing open model or an accurate description of project stage. No
 * performance figure appears, because none is verified.
 */
const SPEC = [
  {
    label: 'Base model',
    value: 'Qwen3-1.7B',
    note: 'Existing open-weight language model.',
  },
  {
    label: 'Inference architecture',
    value: 'AVIKRAT',
    note: 'Persistent-state inference research.',
  },
  {
    label: 'Current stage',
    value: 'Research and validation',
    note: 'Production-scale validation is pending.',
  },
] as const

const CONVENTIONAL = ['Model', 'Historical context', 'Next token'] as const
const PERSISTENT = ['Model', 'Process history once', 'Compact state', 'Next token'] as const

/**
 * A connector between two steps. It is directional at the row layout (`sm`+) —
 * a hairline with a small head — and a plain vertical hairline once the flow
 * stacks on narrow screens, so a step is never followed by an arrow pointing
 * into whitespace after a wrap.
 */
function Connector({ accent = false }: { accent?: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`ml-[3px] h-4 w-px shrink-0 sm:hidden ${
          accent ? 'bg-blue-400/40' : 'bg-white/15'
        }`}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 40 8"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        className={`hidden h-2 w-10 shrink-0 sm:block ${accent ? 'text-blue-400/55' : 'text-white/20'}`}
      >
        <path d="M0 4 H34" />
        <path d="M31 1.5 L37 4 L31 6.5" />
      </svg>
    </>
  )
}

/**
 * One inference path. Steps are deliberately not boxed — spacing, weight and
 * thin connectors carry the relationship, the way a figure in a paper would.
 */
function FlowRow({
  label,
  steps,
  accent = false,
}: {
  label: string
  steps: readonly string[]
  accent?: boolean
}) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-[152px_minmax(0,1fr)] sm:items-center sm:gap-6">
      <p
        className={`text-[11px] font-medium tracking-[0.16em] uppercase ${
          accent ? 'text-blue-300' : 'text-slate-400'
        }`}
      >
        {label}
      </p>
      <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5">
        {steps.map((step, index) => {
          const emphasized =
            accent && (step === 'Process history once' || step === 'Compact state')

          return (
            <Fragment key={step}>
              <span
                className={`text-[15px] leading-6 ${
                  emphasized
                    ? 'text-blue-200'
                    : accent
                      ? 'text-slate-200'
                      : 'text-slate-400'
                }`}
              >
                {step}
              </span>
              {index < steps.length - 1 ? <Connector accent={accent} /> : null}
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}

function InferenceFigure() {
  return (
    /**
     * The left column opens with an eyebrow row (index — label) and a 24px gap
     * before the headline; the right column has no equivalent, so the figure is
     * dropped by that same offset at `lg` to keep the headline and the diagram's
     * caption on one top edge. 39px = the eyebrow line box (15px) + the gap.
     */
    <figure className="lg:mt-[39px]">
      <figcaption className="text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">
        Inference architecture
      </figcaption>

      <div className="mt-7">
        <FlowRow label="Conventional inference" steps={CONVENTIONAL} />

        <div aria-hidden="true" className="my-6 h-px w-full bg-white/10" />

        <FlowRow label="Persistent-state inference" steps={PERSISTENT} accent />
      </div>

      <figcaption className="mt-7 max-w-sm text-xs leading-5 text-slate-400">
        Conceptual comparison of inference paths. Implementation and performance
        remain under evaluation.
      </figcaption>
    </figure>
  )
}

function SpecificationList() {
  return (
    <dl className="mt-14 border-t border-white/10">
      {SPEC.map((row) => (
        <div
          key={row.label}
          className="grid gap-1.5 border-b border-white/10 py-6 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-8"
        >
          <dt className="text-[11px] font-medium tracking-[0.18em] text-slate-400 uppercase sm:pt-1">
            {row.label}
          </dt>
          <dd>
            <p className="text-base font-medium text-white">{row.value}</p>
            <p className="mt-1.5 text-sm leading-6 text-slate-400">{row.note}</p>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function ArrowLink() {
  return (
    <Link
      to="/technology"
      className="group inline-flex items-center gap-2 text-sm font-medium text-blue-300 transition-colors hover:text-blue-200"
    >
      Explore the architecture
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
      >
        <path d="M3 8h9" />
        <path d="M8.5 4.5 12 8l-3.5 3.5" />
      </svg>
    </Link>
  )
}

/**
 * Section 5 — first deployment.
 *
 * The whole argument is that the model is identical and only the inference path
 * differs, so the model node is deliberately drawn in both rows: the
 * duplication is the point, not an oversight.
 */
export function DeploymentSection() {
  return (
    <SectionShell
      id="deployment"
      index="04"
      label="First deployment"
      title={<span className="font-display font-normal tracking-[-0.03em]">Qwen3-1.7B × AVIKRAT</span>}
      lede="An initial deployment demonstration exploring persistent-state inference with an existing language model. AVIKRAT supplies the inference architecture; the model is unchanged."
      split
      glow="right"
      action={<ArrowLink />}
    >
      <InferenceFigure />
      <SpecificationList />
    </SectionShell>
  )
}
