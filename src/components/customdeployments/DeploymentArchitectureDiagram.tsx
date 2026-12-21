import { type ReactNode } from 'react'
import { DEPLOY_GRADIENT, DEPLOY_SURFACE, FLOW_PULSE } from './deploySurface'

/**
 * The architecture diagram for Custom Deployments.
 *
 * Built in HTML/CSS rather than a fixed SVG so it stacks into a readable
 * vertical sequence on small screens instead of shrinking into an unreadable
 * strip. The AVIKRAT path runs down the left; the conventional path — which
 * re-processes the full history at every step — sits alongside it as a labelled
 * baseline, so the contrast is legible at a glance.
 */
export function DeploymentArchitectureDiagram() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10">
      <div className="rounded-sm border border-white/[0.08] bg-[#F5F5F7] p-6 sm:p-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#6E6E73] uppercase">
          AVIKRAT path
        </p>

        <div className="mx-auto mt-7 flex max-w-[440px] flex-col items-center">
          <FlowNode code="L1" label="Application / Agent" sub="The system the workload already runs" />
          <Connector label="work + context" />

          <FlowNode code="L2" label="Model Layer" sub="The open-weight base model, unchanged" />
          <Connector label="routed through" />

          <HighlightNode>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#0071E3] uppercase">
              AVIKRAT Inference Architecture
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <Chip title="Persistent state" sub="Carried across steps" accent />
              <Chip title="Recent context" sub="Bounded local window" dashed />
            </div>
            <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-[#6E6E73] uppercase">
              Context processed once · state carried forward
            </p>
          </HighlightNode>
          <Connector label="executed on" />

          <FlowNode
            code="L4"
            label="Execution Environment"
            sub="Cloud · self-managed · on-premises"
          />
          <Connector label="observed by" />

          <FlowNode
            code="L5"
            label="Monitoring & Evaluation"
            sub="Metrics, baselines, and outputs"
          />
        </div>
      </div>

      <aside className="rounded-sm border border-dashed border-white/[0.12] bg-white/[0.015] p-6">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#6E6E73] uppercase">
          Conventional path · baseline
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <BaselineNode label="Application / Agent" />
          <BaselineConnector />
          <BaselineNode label="Full history re-processed each step" muted />
          <BaselineConnector />
          <BaselineNode label="Model Layer" />
          <BaselineConnector />
          <BaselineNode label="Output" />
        </div>

        <p className="mt-6 text-xs leading-[1.65] text-[#6E6E73] text-pretty">
          Shown for contrast: as a session grows, the conventional path revisits
          more of the history on every step. AVIKRAT investigates whether that
          work can be bounded.
        </p>
      </aside>
    </div>
  )
}

function FlowNode({ code, label, sub }: { code: string; label: string; sub: string }) {
  return (
    <div className="w-full rounded-sm border border-[#0071E359] bg-[#0071E30F] px-4 py-3.5 text-center">
      <p className="font-mono text-[10px] tracking-[0.18em] text-[#6E6E73] uppercase">{code}</p>
      <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#0071E3] uppercase sm:text-[11px]">
        {label}
      </p>
      <p className="mt-1 text-[11px] leading-[1.5] text-[#86868B]">{sub}</p>
    </div>
  )
}

function HighlightNode({ children }: { children: ReactNode }) {
  return (
    <div className="w-full rounded-sm p-px" style={{ backgroundImage: DEPLOY_GRADIENT }}>
      <div
        className="rounded-sm p-4 text-center sm:p-5"
        style={{ backgroundColor: DEPLOY_SURFACE.raised }}
      >
        {children}
      </div>
    </div>
  )
}

function Chip({
  title,
  sub,
  accent = false,
  dashed = false,
}: {
  title: string
  sub: string
  accent?: boolean
  dashed?: boolean
}) {
  return (
    <div
      className={`rounded-sm px-3 py-2.5 text-left ${
        dashed
          ? 'border border-dashed border-[#0071E359] bg-[#0071E312]'
          : 'border border-[#0071E399] bg-[#F5F5F7]'
      }`}
    >
      <p
        className={`font-mono text-[11px] tracking-[0.12em] uppercase ${
          accent ? 'text-[#1D1D1F]' : 'text-[#0071E3]'
        }`}
      >
        {title}
      </p>
      <p className="mt-0.5 text-[10px] leading-[1.4] text-[#6E6E73]">{sub}</p>
    </div>
  )
}

function Connector({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-2">
      <span className={`h-7 w-px bg-[#0071E366] ${FLOW_PULSE}`} />
      <svg
        aria-hidden="true"
        viewBox="0 0 10 6"
        fill="currentColor"
        className="h-1.5 w-2.5 text-[#0071E399]"
      >
        <path d="M0 0 L5 6 L10 0 Z" />
      </svg>
      {label ? (
        <span className="mt-1.5 font-mono text-[10px] tracking-[0.18em] text-[#6E6E73] uppercase">
          {label}
        </span>
      ) : null}
    </div>
  )
}

function BaselineNode({ label, muted = false }: { label: string; muted?: boolean }) {
  return (
    <div
      className={`rounded-sm border px-3 py-2.5 text-center font-mono text-[10px] tracking-[0.1em] uppercase ${
        muted
          ? 'border-dashed border-[#D2D2D7] bg-white/[0.02] text-[#86868B]'
          : 'border-[#2C3550] bg-white/[0.02] text-[#555555]'
      }`}
    >
      {label}
    </div>
  )
}

function BaselineConnector() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <span className="h-4 w-px bg-[#D2D2D7]" />
    </div>
  )
}
