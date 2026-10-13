import { models } from '../../data/models'
import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { SOLUTIONS_SURFACE, FLOW_PULSE } from './solutionsSurface'

/**
 * Section 05 — the concrete starting point.
 *
 * The four facts come from the model data source, so the status shown here is
 * the project's real, current status rather than a hand-written claim. The
 * layered diagram names the separation the whole site depends on: an existing
 * open-weight base model, the AVIKRAT research layer, and the evaluation
 * framework — three distinct things.
 */
export function StartingPointSection() {
  const model = models[0]

  const rows = [
    { label: 'Model', value: model.baseModel },
    { label: 'Research layer', value: 'AVIKRAT persistent-state architecture' },
    {
      label: 'Current focus',
      value: 'Implementation, controlled evaluation, and validation',
    },
  ]

  return (
    <TechSectionShell
      id="starting-point"
      index="05"
      label="A concrete starting point"
      title={
        <>
          Start with{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            Qwen3-1.7B.
          </span>
        </>
      }
      lede="The research direction is explored against an existing open-weight model rather than a new one, so the architecture — not the weights — is the variable under study."
      surface={SOLUTIONS_SURFACE}
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <dl className="border-t border-white/[0.08]">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 border-b border-white/[0.06] py-5 sm:grid-cols-[180px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:pt-0.5">
                  {row.label}
                </dt>
                <dd className="text-sm leading-[1.6] text-[#F7F8FF] text-pretty">
                  {row.value}
                </dd>
              </div>
            ))}

            <div className="grid gap-1 border-b border-white/[0.06] py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:pt-0.5">
                Status
              </dt>
              <dd className="flex flex-wrap items-center gap-3">
                <span className="text-sm leading-[1.6] text-[#F7F8FF]">
                  Research and validation
                </span>
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-[#3A4159] px-2.5 py-1 font-mono text-[8px] tracking-[0.18em] text-[#8C95AE] uppercase">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4A5470]" />
                  Pending validation
                </span>
              </dd>
            </div>
          </dl>

          <p className="mt-7 max-w-[560px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty">
            The demonstration does not modify the base model's weights. It
            applies the research architecture to an existing model so that any
            future efficiency and quality results can be compared against a
            full-context baseline on the same model.
          </p>

          <div className="mt-9">
            <Button to="/models/qwen3-1.7b" variant="outline" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">
                Explore the Model Demonstration
              </span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ModelLayerDiagram />
        </div>
      </div>
    </TechSectionShell>
  )
}

function ModelLayerDiagram() {
  return (
    <svg
      viewBox="0 0 360 300"
      role="img"
      aria-label="Layered diagram: an existing open-weight base model (Qwen3-1.7B) sits beneath the AVIKRAT persistent-state research layer, which is evaluated by a separate controlled evaluation framework."
      className="mx-auto h-auto w-full max-w-[360px]"
    >
      <defs>
        <linearGradient id="sol-layer" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="sol-layer-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* base model */}
      <rect x="40" y="30" width="280" height="56" rx="3" fill="#0D1020" stroke="#242A40" />
      <text x="180" y="54" textAnchor="middle" fontSize="8" letterSpacing="2.5" fill="#6C7A99">
        BASE MODEL
      </text>
      <text x="180" y="72" textAnchor="middle" fontSize="12" letterSpacing="1.5" fill="#E8EBFF">
        QWEN3-1.7B
      </text>

      <line
        x1="180"
        y1="86"
        x2="180"
        y2="104"
        stroke="#398BFF99"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M175 104 L180 112 L185 104 Z" fill="#398BFF99" />

      {/* research layer — highlighted */}
      <circle cx="180" cy="146" r="70" fill="url(#sol-layer-glow)" />
      <rect x="40" y="116" width="280" height="60" rx="3" fill="#0D1020" stroke="url(#sol-layer)" />
      <text x="180" y="140" textAnchor="middle" fontSize="8" letterSpacing="2.5" fill="#9FB3FF">
        RESEARCH LAYER
      </text>
      <text x="180" y="158" textAnchor="middle" fontSize="11" letterSpacing="1.2" fill="#CFD6FF">
        AVIKRAT PERSISTENT STATE
      </text>

      <line
        x1="180"
        y1="176"
        x2="180"
        y2="194"
        stroke="#398BFF66"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M175 194 L180 202 L185 194 Z" fill="#398BFF66" />

      {/* evaluation */}
      <rect
        x="40"
        y="204"
        width="280"
        height="56"
        rx="3"
        fill="#398BFF12"
        stroke="#398BFF59"
        strokeDasharray="5 4"
      />
      <text x="180" y="228" textAnchor="middle" fontSize="8" letterSpacing="2.5" fill="#6C7A99">
        EVALUATION
      </text>
      <text x="180" y="246" textAnchor="middle" fontSize="11" letterSpacing="1.2" fill="#9FB3FF">
        CONTROLLED FRAMEWORK
      </text>

      <text x="180" y="288" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#5D6784">
        WEIGHTS UNCHANGED · ARCHITECTURE UNDER STUDY
      </text>
    </svg>
  )
}
