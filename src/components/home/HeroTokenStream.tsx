import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const TOKENS = [
  'the of to inference batch_32 0x8F3A 12k latency {"model":"prototype"} stream token cache_hit embeddings context prefill kv-cache python float16 parallel throughput queue prompt_tokens logits softmax <endoftext> state memory turn carry efficiently persistent context window decode sample temperature top_p attention heads layers residual norm ',
  'def generate(): response stream token 72 cache embeddings context_128k [0.42] prefill kv-cache throughput peak async for result tokens carry prompt_tokens {"tokens":128} softmax <endoftext> wait next_token rate_limit scale streaming {"finish":"stop"} carried efficiently state ',
  'inference latency cache_hit context stream token embeddings prefill decode attention memory footprint long_context validation proof_of_concept persistent_state turn_n+1 carry context efficiently tokens logits queue batch parallel float16 ',
]

// Reference: one sweeping arc band. Upper ribbons fall from top-centre and
// bend right into the card's left edge; lower ribbons leave the card and
// sweep down-left to the bottom. Card left edge sits near x=1030 in a
// 1440-wide hero, vertical centre near y=330.
function ribbonPath(i: number, total: number) {
  const third = total / 3
  if (i < third) {
    const t = i / (third - 1)
    const startX = 240 + t * 720
    const startY = -50 + t * 60
    const endY = 140 + t * 225
    return `M ${startX} ${startY} C ${startX + 330} ${30 + t * 90}, 880 ${endY - 90}, 1032 ${endY}`
  }
  if (i < third * 2) {
    // middle streams run left-to-right into the card, filling the centre
    const t = (i - third) / (third - 1)
    const y = 165 + t * 380
    const startX = 400 + Math.abs(t - 0.5) * 260
    return `M ${startX} ${y - 26} C 700 ${y - 34}, 880 ${y - 8}, 1032 ${y}`
  }
  const t = (i - third * 2) / (third - 1)
  const startY = 335 + t * 225
  const endX = 380 + t * 560
  return `M 1032 ${startY} C 880 ${startY + 110}, ${endX + 300} 620, ${endX} 810`
}

function TokenBackground() {
  const total = 66
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60 lg:opacity-100"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {Array.from({ length: total }, (_, i) => (
          <path key={i} id={`ribbon-${i}`} d={ribbonPath(i, total)} fill="none" />
        ))}
        <linearGradient id="ribbon-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="34%" stopColor="#6f6f6f" />
          <stop offset="58%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <mask id="ribbon-mask">
          <rect x="0" y="0" width="1440" height="760" fill="url(#ribbon-fade)" />
        </mask>
      </defs>
      <g mask="url(#ribbon-mask)">
        {Array.from({ length: total }, (_, i) => {
          const centre = 1 - Math.abs((i % (total / 3)) / (total / 3 - 1) - 0.5) * 2
          return (
            <text
              key={i}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize={10.5 + centre * 1.8}
              fill="#8E8E96"
              opacity={0.42 + centre * 0.38}
              letterSpacing="0.4"
            >
              <textPath href={`#ribbon-${i}`} startOffset={`${(i * 41) % 340}px`}>
                {TOKENS[i % TOKENS.length].repeat(3)}
                <animate
                  attributeName="startOffset"
                  from={`${(i * 41) % 340}px`}
                  to={`${((i * 41) % 340) + 420}px`}
                  dur={`${30 + (i % 7) * 5}s`}
                  repeatCount="indefinite"
                />
              </textPath>
            </text>
          )
        })}
      </g>
    </svg>
  )
}

const TYPED = 'The model\ncarried the token\nstream efficiently'

function LiveOutputCard() {
  const [count, setCount] = useState(TYPED.length)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = 0
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      n += 1
      if (n > TYPED.length + 28) n = 0
      setCount(Math.min(n, TYPED.length))
      timer = setTimeout(tick, n > TYPED.length ? 90 : 55)
    }
    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div className="relative z-10 w-full max-w-[392px] rounded-[14px] bg-[#0B4FE0] p-6 text-white shadow-[0_18px_44px_rgba(11,79,224,0.25)]">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] uppercase">
          <span className="h-[7px] w-[7px] rounded-full bg-emerald-300" aria-hidden="true" />
          Live output
        </p>
        <p className="text-[13px] text-white/85">conceptual demo</p>
      </div>
      <p className="mt-6 min-h-[78px] font-mono text-[16px] leading-[1.6] whitespace-pre-line">
        {TYPED.slice(0, count)}
        <span className="hero-cursor ml-0.5 inline-block h-[1.05em] w-[8px] translate-y-[3px] bg-white" aria-hidden="true" />
      </p>
      <div className="border-b border-dashed border-white/50" />
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          ['Persistent', 'state architecture'],
          ['Validation', 'in progress'],
          ['Metrics', 'pending'],
        ].map(([big, small]) => (
          <div key={big} className="border-l border-white/25 pl-3 first:border-l-0 first:pl-0">
            <p className="text-[19px] leading-tight font-semibold">{big}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/75">{small}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-nowrap items-center gap-1 overflow-hidden border-t border-white/20 pt-3.5 font-mono text-[10px]">
        {['-The', '-model', '-carried', '-the', '-token', '-stream', '-efficiently'].map((chip) => (
          <span key={chip} className="shrink-0 rounded-[4px] bg-white/15 px-1.5 py-1 whitespace-nowrap">{chip}</span>
        ))}
        <span className="px-0.5 py-1" aria-hidden="true">|</span>
      </div>
    </div>
  )
}

export function HeroTokenStream() {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      <TokenBackground />
      {/* soft white fade so headline stays legible over ribbons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.82)_30%,rgba(255,255,255,0.18)_52%,rgba(255,255,255,0)_72%)]" />
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 pt-14 pb-14 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:pt-[72px] lg:pb-[72px]">
        <div className="relative z-10 min-w-0">
          <div className="flex flex-wrap items-center gap-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C9D9F2] bg-white/85 px-3.5 py-[7px] text-[11.5px] font-medium tracking-[0.16em] text-[#0B4FE0] uppercase">
              <span className="h-[7px] w-[7px] rounded-full bg-[#0B4FE0] ring-4 ring-[#0B4FE0]/15" aria-hidden="true" />
              Live token stream
            </p>
            <p className="text-[14.5px] text-text-secondary">proof of concept</p>
          </div>
          <h1 className="font-display mt-7 text-[clamp(2.9rem,5.4vw,4.85rem)] leading-[1.02] font-bold tracking-[-0.03em] text-text-primary">
            AI inference,
            <br />
            carried more
            <br />
            <span className="text-[#0B4FE0]">efficiently.</span>
          </h1>
          <p className="mt-7 max-w-full text-[17px] sm:max-w-[470px] leading-[1.55] text-text-secondary">
            AVIKRAT is researching inference infrastructure that changes how AI
            systems carry context - reducing the memory and compute burden of
            long-running workloads.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/technology" className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#0B4FE0] px-7 text-[15.5px] font-medium text-white transition-colors hover:bg-[#0A44C2]">
              Explore the technology <span aria-hidden="true">→</span>
            </Link>
            <Link to="/research" className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-border-strong bg-white/85 px-7 text-[15.5px] font-medium text-text-primary transition-colors hover:border-text-primary">
              <span aria-hidden="true" className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-text-primary text-[8px]">▶</span>
              Explore the research
            </Link>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-text-primary">
            {['Proof of concept', 'Validation in progress', 'Jodhpur, India'].map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4">
                {idx > 0 && <span aria-hidden="true" className="h-4 w-px bg-border-strong" />}
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="flex h-[17px] w-[17px] items-center justify-center rounded-full border border-text-primary text-[9px]">✓</span>
                  {item}
                </span>
              </span>
            ))}
          </p>
        </div>
        <div className="relative z-10 flex lg:justify-end lg:pr-2">
          <LiveOutputCard />
        </div>
      </div>
      <div className="relative border-t border-border">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-6 py-4 sm:px-10 lg:px-14">
          <p className="text-[13px] text-text-secondary">
            AVIKRAT - persistent-state AI inference
          </p>
          <p className="flex items-center gap-2 text-[13px] text-text-secondary">
            <span className="h-[7px] w-[7px] rounded-full bg-emerald-500" aria-hidden="true" />
            Proof of concept
            <span aria-hidden="true" className="mx-1 h-4 w-px bg-border-strong" />
            Validation in progress
          </p>
        </div>
      </div>
      <style>{`
        .hero-cursor { animation: hero-blink 1s steps(1) infinite; }
        @keyframes hero-blink { 50% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .hero-cursor { animation: none; }
        }
      `}</style>
    </section>
  )
}
