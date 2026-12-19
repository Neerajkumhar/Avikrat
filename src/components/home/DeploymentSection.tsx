import { Link } from 'react-router-dom'
import { Section } from '../layout/Section'

const SPEC = [
  { label: 'Base model', value: 'Qwen3-1.7B', note: 'Existing open-weight language model.' },
  { label: 'Inference architecture', value: 'AVIKRAT', note: 'Persistent-state inference research.' },
  { label: 'Current stage', value: 'Research and validation', note: 'Production-scale validation is pending.' },
] as const

const CONVENTIONAL = ['Model', 'Historical context', 'Next token'] as const
const PERSISTENT = ['Model', 'Process history once', 'Compact state', 'Next token'] as const

function Connector({ accent = false }: { accent?: boolean }) {
  return (
    <>
      <span aria-hidden="true" className={`ml-[3px] h-4 w-px shrink-0 sm:hidden ${accent ? 'bg-accent/40' : 'bg-border'}`} />
      <svg
        aria-hidden="true"
        viewBox="0 0 40 8"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        className={`hidden h-2 w-10 shrink-0 sm:block ${accent ? 'text-accent/55' : 'text-text-muted'}`}
      >
        <path d="M0 4 H34" />
        <path d="M31 1.5 L37 4 L31 6.5" />
      </svg>
    </>
  )
}

function FlowRow({ label, steps, accent = false }: { label: string; steps: readonly string[]; accent?: boolean }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-[152px_minmax(0,1fr)] sm:items-center sm:gap-6">
      <p className={`text-[11px] font-medium tracking-[0.16em] uppercase ${accent ? 'text-accent' : 'text-text-muted'}`}>
        {label}
      </p>
      <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5">
        {steps.map((step, index) => {
          const emphasized = accent && (step === 'Process history once' || step === 'Compact state')
          return (
            <span key={step} className="flex items-center gap-2">
              <span className={`text-[15px] leading-6 ${emphasized ? 'text-text-primary' : accent ? 'text-text-secondary' : 'text-text-secondary'}`}>
                {step}
              </span>
              {index < steps.length - 1 && <Connector accent={accent} />}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function InferenceFigure() {
  return (
    <figure className="lg:mt-[39px]">
      <figcaption className="text-[11px] font-medium tracking-[0.2em] text-text-muted uppercase">
        Inference architecture
      </figcaption>
      <div className="mt-7">
        <FlowRow label="Conventional inference" steps={CONVENTIONAL} />
        <div aria-hidden="true" className="my-6 h-px w-full bg-border" />
        <FlowRow label="Persistent-state inference" steps={PERSISTENT} accent />
      </div>
      <figcaption className="mt-7 max-w-sm text-xs leading-5 text-text-muted">
        Conceptual comparison of inference paths. Implementation and performance remain under evaluation.
      </figcaption>
    </figure>
  )
}

function SpecificationList() {
  return (
    <dl className="mt-14 border-t border-border">
      {SPEC.map((row) => (
        <div key={row.label} className="grid gap-1.5 border-b border-border py-6 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-8">
          <dt className="text-[11px] font-medium tracking-[0.18em] text-text-muted uppercase sm:pt-1">
            {row.label}
          </dt>
          <dd>
            <p className="text-base font-medium text-text-primary">{row.value}</p>
            <p className="mt-1.5 text-sm leading-6 text-text-secondary">{row.note}</p>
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
      className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
    >
      Explore the architecture
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5">
        <path d="M3 8h9" />
        <path d="M8.5 4.5 12 8l-3.5 3.5" />
      </svg>
    </Link>
  )
}

export function DeploymentSection() {
  return (
    <Section tone="glass" id="deployment" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            04 — First deployment
          </p>
        </div>
        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
          Qwen3-1.7B × AVIKRAT
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          An initial deployment demonstration exploring persistent-state inference with an existing language model.
          AVIKRAT supplies the inference architecture; the model is unchanged.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-start">
          <InferenceFigure />
          <SpecificationList />
        </div>

        <div className="mt-14 flex items-center gap-2">
          <ArrowLink />
        </div>
      </div>
    </Section>
  )
}
