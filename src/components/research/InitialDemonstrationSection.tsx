import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'
import { Button } from '../buttons/Button'
import { models } from '../../data/models'

/**
 * Section 06 — the initial demonstration.
 *
 * Names the third component of the research honestly: the base model and the
 * inference architecture are separate things. A quiet two-block schematic shows
 * the open-weight model feeding the AVIKRAT inference architecture — it never
 * draws AVIKRAT as a model. The stage is stated as research and validation, and
 * a link leads to the fuller Qwen3-1.7B demonstration page.
 */
export function InitialDemonstrationSection() {
  const model = models[0]

  return (
    <TechSectionShell
      id="demonstration"
      index="06"
      label="Initial demonstration"
      title={
        <>
          {model.baseModel}{' '}
          <span className="text-[#6E6E73]">×</span>{' '}
          <span className="bg-[#0071E3] bg-clip-text text-transparent">
            AVIKRAT
          </span>
        </>
      }
      titleClassName="text-[clamp(1.7rem,5.8vw,3.8rem)]! sm:text-[clamp(2.3rem,5vw,3.6rem)]! lg:text-[clamp(46px,4vw,58px)]!"
      tone="raised"
      surface={RESEARCH_SURFACE}
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="max-w-[520px] text-[15px] leading-[1.75] text-[#555555] text-pretty sm:text-base">
            An initial demonstration exploring persistent-state inference with
            an existing open-weight language model.
          </p>

          <dl className="mt-10 border-t border-border">
            {[
              ['Base model', model.baseModel],
              ['Research architecture', 'AVIKRAT'],
              ['Stage', 'Research and validation'],
            ].map(([term, value]) => (
              <div
                key={term}
                className="flex items-baseline justify-between gap-6 border-b border-border py-4"
              >
                <dt className="font-mono text-[10px] tracking-[0.18em] text-[#6E6E73] uppercase">
                  {term}
                </dt>
                <dd className="text-right font-display text-base font-normal text-[#1D1D1F] sm:text-lg">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-[520px] text-sm leading-[1.75] text-[#555555] text-pretty sm:text-[15px]">
            The model and the inference architecture are separate components.
            AVIKRAT is an inference approach applied to the model — it is not
            itself a foundation model, and production-scale validation is not
            complete.
          </p>

          <div className="mt-9">
            <Button to="/models/qwen3-1.7b" variant="brand" size="lg">
              <span className="font-display text-xs tracking-[0.22em] uppercase">
                View the Qwen3-1.7B demonstration
              </span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <DemonstrationDiagram baseModel={model.baseModel} />
        </div>
      </div>
    </TechSectionShell>
  )
}

function DemonstrationDiagram({ baseModel }: { baseModel: string }) {
  return (
    <svg
      viewBox="0 0 460 300"
      role="img"
      aria-label={`Conceptual schematic: the ${baseModel} base model feeds the AVIKRAT inference architecture, which produces the next token. The model and the inference architecture are separate components`}
      className="mx-auto h-auto w-full max-w-[460px]"
    >
      <defs>
        <linearGradient id="rd-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0071E3" />
          <stop offset="100%" stopColor="#0071E3" />
        </linearGradient>
      </defs>

      {/* base model — the constant */}
      <rect x="30" y="30" width="400" height="58" rx="3" fill="#F5F5F7" stroke="#D2D2D7" />
      <text x="230" y="55" textAnchor="middle" fontSize="13" letterSpacing="1.5" fill="#1D1D1F">
        {baseModel.toUpperCase()}
      </text>
      <text x="230" y="74" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#6E6E73">
        BASE MODEL · LEARNED PARAMETERS
      </text>

      {/* hand-off */}
      <line x1="230" y1="88" x2="230" y2="106" stroke="#0071E366" strokeWidth="1.5" />
      <path d="M225 106 L230 114 L235 106 Z" fill="#0071E366" />

      {/* inference architecture — the research layer */}
      <rect
        x="30"
        y="118"
        width="400"
        height="66"
        rx="3"
        fill="#0071E314"
        stroke="url(#rd-grad)"
      />
      <text x="230" y="145" textAnchor="middle" fontSize="12" letterSpacing="1.5" fill="#0071E3">
        AVIKRAT
      </text>
      <text x="230" y="165" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#0071E3">
        INFERENCE ARCHITECTURE · RESEARCH
      </text>

      {/* hand-off to output */}
      <line x1="230" y1="184" x2="230" y2="202" stroke="#0071E399" strokeWidth="1.5" />
      <path d="M225 202 L230 210 L235 202 Z" fill="#0071E399" />

      {/* output */}
      <rect x="110" y="214" width="240" height="42" rx="3" fill="#F5F5F7" stroke="#0071E399" />
      <text x="230" y="240" textAnchor="middle" fontSize="10" letterSpacing="1.5" fill="#1D1D1F">
        NEXT TOKEN
      </text>

      <text x="230" y="288" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#6E6E73">
        MODEL UNCHANGED · INFERENCE UNDER INVESTIGATION
      </text>
    </svg>
  )
}
