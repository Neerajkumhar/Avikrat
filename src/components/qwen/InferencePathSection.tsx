import { TechSectionShell } from '../technology/TechSectionShell'
import { QWEN_SURFACE } from './qwenSurface'

const STEPS = [
  { label: 'Historical Context', detail: 'Accumulated interaction history', core: false },
  { label: 'Context Processing', detail: 'Processed into a compact form', core: false },
  { label: 'Persistent State', detail: 'Retained across decoding steps', core: true },
  { label: 'Recent Local Context', detail: 'The active window', core: false },
  { label: 'Model Decoding', detail: 'State + recent context', core: false },
  { label: 'Next Token', detail: 'Generated output', core: false },
] as const

/**
 * Section 02 — the inference path.
 *
 * A six-node conceptual map drawn twice: a wide two-row graph on desktop (the
 * historical lane processes once into persistent state; persistent state and
 * recent local context merge at decoding), and a vertical rail on mobile so
 * nothing depends on horizontal scrolling. The caption is explicit that this
 * is the research direction, not a documented implementation detail.
 */
export function InferencePathSection() {
  return (
    <TechSectionShell
      id="inference-path"
      index="02"
      label="Architecture"
      tone="raised"
      title="Inside the inference path."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      lede="The sequence below is how the research direction describes inference: process accumulated history once, retain a compact state, and decode each token from that state alongside the most recent local context."
      surface={{ base: QWEN_SURFACE.base, raised: QWEN_SURFACE.secondary, accent: QWEN_SURFACE.accent }}
    >
      {/* Desktop: two-row graph */}
      <div className="hidden lg:block">
        <InferenceGraph />
      </div>

      {/* Tablet & mobile: vertical rail */}
      <ol className="relative lg:hidden">
        <span
          aria-hidden="true"
          className="absolute top-[6px] bottom-[6px] left-[4px] w-px bg-white/10"
        />
        {STEPS.map((step, i) => (
          <li key={step.label} className="relative py-4 pl-8 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-[22px] left-0 h-[9px] w-[9px] rounded-[1px] border first:top-0 ${
                step.core
                  ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_12px_rgba(57,143,255,0.7)]'
                  : 'border-[#398BFF]/60 bg-[#0D1020]'
              }`}
            />
            <p className="font-mono text-[9px] tracking-[0.2em] text-[#5D6784] uppercase">
              {String(i + 1).padStart(2, '0')}
            </p>
            <p
              className={`mt-1 font-display text-lg leading-snug font-normal tracking-[-0.02em] ${
                step.core
                  ? 'bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent'
                  : 'text-[#F7F8FF]'
              }`}
            >
              {step.label}
            </p>
            <p className="mt-1 text-[13px] leading-[1.6] text-[#A1A9BF]">{step.detail}</p>
          </li>
        ))}
      </ol>

      <p className="mt-10 font-mono text-[9px] leading-[1.8] tracking-[0.12em] text-[#5D6784] uppercase">
        Conceptual representation of the persistent-state inference research
        direction — not a documented implementation detail.
      </p>
    </TechSectionShell>
  )
}

function InferenceGraph() {
  return (
    <svg
      viewBox="0 0 1000 300"
      role="img"
      aria-label="Flow diagram: historical context is processed into a persistent state; persistent state and recent local context both feed model decoding, which generates the next token"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="ip-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
      </defs>

      {/* column headers */}
      <text x="60" y="34" fontSize="8" letterSpacing="2" fill="#6C7A99">
        01
      </text>
      <text x="310" y="34" fontSize="8" letterSpacing="2" fill="#6C7A99">
        02
      </text>
      <text x="560" y="34" fontSize="8" letterSpacing="2" fill="#6C7A99">
        03
      </text>
      <text x="790" y="34" fontSize="8" letterSpacing="2" fill="#6C7A99">
        06
      </text>

      {/* top lane — the historical path, processed once */}
      <Node x={60} y={56} w={180} label="HISTORICAL CONTEXT" fill="#398BFF12" stroke="#398BFF66" textFill="#9FB3FF" />
      <Arrow x1={240} y1={78} x2={306} y2={78} />
      <Node x={310} y={56} w={180} label="CONTEXT PROCESSING" fill="#398BFF1F" stroke="#398BFF80" textFill="#9FB3FF" />
      <Arrow x1={490} y1={78} x2={556} y2={78} />
      <Node x={560} y={56} w={180} label="PERSISTENT STATE" stroke="url(#ip-core)" textFill="#CFD6FF" />

      {/* persistent state → decoding */}
      <line x1="650" y1="100" x2="650" y2="172" stroke="#398BFF80" strokeWidth="1.5" />
      <path d="M645 172 L650 180 L655 172 Z" fill="#398BFF80" />
      <text x="664" y="140" fontSize="8" letterSpacing="1.5" fill="#6C7A99">
        RETAINED
      </text>

      {/* bottom lane — recent local context joins the retained state */}
      <Node x={310} y={180} w={180} label="RECENT LOCAL CONTEXT" fill="#398BFF12" stroke="#398BFF59" textFill="#9FB3FF" />
      <Arrow x1={490} y1={202} x2={556} y2={202} />
      <Node x={560} y={180} w={180} label="MODEL DECODING" fill="#398BFF14" stroke="#398BFF80" textFill="#9FB3FF" />
      <Arrow x1={740} y1={202} x2={786} y2={202} />
      <Node x={790} y={180} w={180} label="NEXT TOKEN" stroke="#8657FF99" textFill="#E8EBFF" />

      {/* lane notes */}
      <text x="60" y="128" fontSize="8" letterSpacing="1.5" fill="#5D6784">
        PROCESS ONCE
      </text>
      <text x="310" y="252" fontSize="8" letterSpacing="1.5" fill="#5D6784">
        ACTIVE WINDOW
      </text>
      <text x="60" y="284" fontSize="8" letterSpacing="1.8" fill="#5D6784">
        HISTORY RETAINED AS COMPACT STATE — RECENT CONTEXT DECODED LOCALLY
      </text>
    </svg>
  )
}

function Node({
  x,
  y,
  w,
  label,
  fill = '#0D1020',
  stroke = '#242A40',
  textFill = '#E8EBFF',
}: {
  x: number
  y: number
  w: number
  label: string
  fill?: string
  stroke?: string
  textFill?: string
}) {
  const h = 44
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={2} fill={fill} stroke={stroke} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 3.5}
        textAnchor="middle"
        fontSize="9.5"
        letterSpacing="1"
        fill={textFill}
      >
        {label}
      </text>
    </>
  )
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke="#398BFF80" strokeWidth="1.5" />
      <path d={`M${x2 - 6} ${y2 - 3.5} L${x2} ${y2} L${x2 - 6} ${y2 + 3.5} Z`} fill="#398BFF80" />
    </>
  )
}
