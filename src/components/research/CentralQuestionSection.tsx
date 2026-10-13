import { TechSectionShell } from '../technology/TechSectionShell'
import { RESEARCH_SURFACE } from './researchSurface'

/**
 * Section 01 — the central research question.
 *
 * States the idea in one line, then draws it against the conventional path so
 * the difference is spatial, not rhetorical. The left lane carries accumulated
 * history forward as active input on every step; the right lane processes
 * history once and retains a persistent state beside a small recent window. A
 * large two-lane schematic (stacked rails on small screens) — explicitly
 * labelled a conceptual architecture, with no performance outcome attached.
 */
export function CentralQuestionSection() {
  return (
    <TechSectionShell
      id="central-question"
      index="01"
      label="The central question"
      title="What if inference didn't need to carry everything forward?"
      titleClassName="text-[clamp(1.35rem,5.6vw,3.7rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      surface={RESEARCH_SURFACE}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
        <p className="max-w-[560px] text-[15px] leading-[1.75] text-[#A1A9BF] text-pretty lg:col-span-7">
          Conventional inference often uses accumulated context as part of the
          active input to subsequent decoding. AVIKRAT investigates an approach
          in which historical information is processed into a persistent
          representation and combined with recent local context.
        </p>
        <p className="max-w-[420px] font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-[#5D6784] uppercase lg:col-span-5">
          This is a conceptual architecture. Implementation details and
          performance outcomes have not been validated.
        </p>
      </div>

      <div className="mt-14 lg:mt-16">
        <div className="hidden lg:block">
          <QuestionComparison />
        </div>
        <div className="lg:hidden">
          <div className="grid gap-10 md:grid-cols-2">
            <ComparisonRail
              tone="muted"
              header="Conventional path"
              steps={['Historical context', 'Active context', 'Next-token generation']}
            />
            <ComparisonRail
              tone="electric"
              header="AVIKRAT research direction"
              steps={[
                'Historical context',
                'Process once',
                'Persistent state + recent context',
                'Next-token generation',
              ]}
              core="Persistent state + recent context"
            />
          </div>
        </div>

        <p className="mt-8 max-w-[720px] font-mono text-[9px] leading-[1.9] tracking-[0.16em] text-[#5D6784] uppercase sm:text-[10px]">
          Both paths produce the next token. The difference is what the inference
          path carries between steps — and what it re-processes.
        </p>
      </div>
    </TechSectionShell>
  )
}

function QuestionComparison() {
  return (
    <svg
      viewBox="0 0 1000 300"
      role="img"
      aria-label="Conceptual comparison of two inference paths. Conventional path: historical context flows to an active context, then to next-token generation. AVIKRAT research direction: historical context is processed once into a persistent state plus recent local context, then to next-token generation"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="rq-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
      </defs>

      {/* lane A — conventional */}
      <text x="40" y="46" fontSize="9" letterSpacing="2.5" fill="#6C7A99">
        CONVENTIONAL PATH
      </text>
      <Node x={40} y={58} w={190} h={44} label="HISTORICAL CONTEXT" muted />
      <FlowArrow x1={230} y1={80} x2={270} y2={80} color="#3A4460" />
      <Node x={270} y={58} w={330} h={44} label="ACTIVE CONTEXT" muted />
      <FlowArrow x1={600} y1={80} x2={640} y2={80} color="#3A4460" />
      <Node x={640} y={58} w={330} h={44} label="NEXT-TOKEN GENERATION" muted />
      <text x="435" y="120" textAnchor="middle" fontSize="8" letterSpacing="1.5" fill="#5D6784">
        ACCUMULATED HISTORY CARRIED FORWARD EACH STEP
      </text>

      {/* divider */}
      <line x1="40" y1="150" x2="970" y2="150" stroke="#242A40" />

      {/* lane B — AVIKRAT research direction */}
      <text x="40" y="180" fontSize="9" letterSpacing="2.5" fill="#9FB3FF">
        AVIKRAT RESEARCH DIRECTION
      </text>
      <Node x={40} y={192} w={190} h={50} label="HISTORICAL CONTEXT" />
      <FlowArrow x1={230} y1={217} x2={270} y2={217} color="#398BFF80" />
      <Node x={270} y={192} w={150} h={50} label="PROCESS ONCE" />
      <FlowArrow x1={420} y1={217} x2={460} y2={217} color="#398BFF80" />
      <Node x={460} y={192} w={300} h={50} label="PERSISTENT STATE + RECENT CONTEXT" core />
      <FlowArrow x1={760} y1={217} x2={800} y2={217} color="#8657FF80" />
      <Node x={800} y={192} w={170} h={50} label="NEXT-TOKEN GENERATION" />
      <text x="345" y="266" textAnchor="middle" fontSize="8" letterSpacing="1.5" fill="#9FB3FF">
        HISTORY COMPRESSED ONCE
      </text>
      <text x="610" y="266" textAnchor="middle" fontSize="8" letterSpacing="1.5" fill="#9FB3FF">
        STATE RETAINED ACROSS STEPS
      </text>
    </svg>
  )
}

function Node({
  x,
  y,
  w,
  h,
  label,
  muted = false,
  core = false,
}: {
  x: number
  y: number
  w: number
  h: number
  label: string
  muted?: boolean
  core?: boolean
}) {
  const fill = core ? '#398BFF1F' : muted ? '#0A0E1C' : '#0D1020'
  const stroke = core ? 'url(#rq-grad)' : muted ? '#2A3350' : '#398BFF59'
  const textFill = core ? '#E8EBFF' : muted ? '#8E9AB2' : '#B6C2FF'
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={fill} stroke={stroke} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 3.5}
        textAnchor="middle"
        fontSize={w < 180 ? '9.5' : '10.5'}
        letterSpacing="1.3"
        fill={textFill}
      >
        {label}
      </text>
    </>
  )
}

function FlowArrow({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  color: string
}) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke={color} strokeWidth="1.5" />
      <path d={`M${x2 - 6} ${y2 - 3.5} L${x2} ${y2} L${x2 - 6} ${y2 + 3.5} Z`} fill={color} />
    </>
  )
}

function ComparisonRail({
  tone,
  header,
  steps,
  core,
}: {
  tone: 'muted' | 'electric'
  header: string
  steps: string[]
  core?: string
}) {
  const electric = tone === 'electric'
  return (
    <div className="border-t border-white/[0.06] pt-6">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`h-[3px] w-[3px] ${
            electric
              ? 'bg-[#398BFF] shadow-[0_0_8px_rgba(57,143,255,0.9)]'
              : 'bg-[#3A4460]'
          }`}
        />
        <p
          className={`font-mono text-[9px] tracking-[0.22em] uppercase sm:text-[10px] ${
            electric ? 'text-[#9FB3FF]' : 'text-[#67728C]'
          }`}
        >
          {header}
        </p>
      </div>

      <ol className="mt-6 space-y-6">
        {steps.map((step, i) => {
          const isCore = electric && core === step
          return (
            <li key={step} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-[3px] -left-5 h-[9px] w-[9px] rounded-[1px] border ${
                  isCore
                    ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_14px_rgba(57,143,255,0.75)]'
                    : electric
                      ? 'border-[#398BFF]/60 bg-[#0D1020]'
                      : 'border-[#2A3350] bg-[#0A0E1C]'
                }`}
              />
              <div className="pl-6">
                <p
                  className={`text-[15px] leading-snug font-medium ${
                    isCore
                      ? 'bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent'
                      : electric
                        ? 'text-[#E8EBFF]'
                        : 'text-[#9AA5BC]'
                  }`}
                >
                  {step}
                </p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-[#5D6784] uppercase">
                  Step {String(i + 1).padStart(2, '0')}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
