import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const TOKENS = [
  'the of to inference batch_32 0x8F3A 12k latency {"model":"prototype"} stream token cache_hit embeddings context prefill kv-cache python float16 parallel throughput queue prompt_tokens logits softmax <endoftext> state memory turn carry efficiently persistent context window decode sample temperature top_p attention heads layers residual norm ',
  'def generate(): response stream token 72 cache embeddings context_128k [0.42] prefill kv-cache throughput peak async for result tokens carry prompt_tokens {"tokens":128} softmax <endoftext> wait next_token rate_limit scale streaming {"finish":"stop"} carried efficiently state ',
  'inference latency cache_hit context stream token embeddings prefill decode attention memory footprint long_context validation proof_of_concept persistent_state turn_n+1 carry context efficiently tokens logits queue batch parallel float16 ',
]

function ribbonPath(i: number, total: number) {
  // Ribbons start spread across top/bottom/left and converge to the card's left edge (~1090, 410)
  const t = i / (total - 1) // 0..1
  const spread = (t - 0.5) * 2 // -1..1
  const startY = 410 + spread * 560
  const startX = 40 + Math.abs(spread) * 380
  const c1x = 620 + Math.abs(spread) * 120
  const c1y = 410 + spread * 400
  const c2x = 940
  const c2y = 410 + spread * 150
  const endY = 410 + spread * 118
  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, 1095 ${endY}`
}

function TokenBackground({ active }: { active: boolean }) {
  const total = 30
  const svgRef = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    // SMIL textPath animation re-lays-out 30 long strings every frame.
    // Pause it whenever the hero is off-screen or the user is scrolling,
    // so it can never compete with scroll rendering.
    if (active) svg.unpauseAnimations()
    else svg.pauseAnimations()
  }, [active])
  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70 lg:opacity-100"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {Array.from({ length: total }, (_, i) => (
          <path key={i} id={`ribbon-${i}`} d={ribbonPath(i, total)} fill="none" />
        ))}
      </defs>
      {Array.from({ length: total }, (_, i) => {
        const centre = 1 - Math.abs(i / (total - 1) - 0.5) * 2
        return (
          <text
            key={i}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize={12 + centre * 3}
            fill="#8A8A93"
            opacity={0.16 + centre * 0.3}
            letterSpacing="0.5"
          >
            <textPath href={`#ribbon-${i}`} startOffset={`${(i * 37) % 320}px`}>
              {TOKENS[i % TOKENS.length].repeat(3)}
              <animate
                attributeName="startOffset"
                from={`${(i * 37) % 320}px`}
                to={`${((i * 37) % 320) + 420}px`}
                dur={`${26 + (i % 7) * 5}s`}
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        )
      })}
    </svg>
  )
}

const TYPED = 'The model\ncarried the token\nstream efficiently'

function LiveOutputCard({ active }: { active: boolean }) {
  const [count, setCount] = useState(TYPED.length)
  useEffect(() => {
    if (!active) return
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
  }, [active])
  return (
    <div className="relative z-10 w-full max-w-[430px] rounded-[18px] bg-[#0B4FE0] p-6 text-white shadow-[0_24px_60px_rgba(11,79,224,0.28)] sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-mono text-[12px] tracking-[0.14em] uppercase">
          <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
          Live output
        </p>
        <p className="font-mono text-[12px] text-white/80">conceptual demo</p>
      </div>
      <p className="mt-7 min-h-[96px] font-mono text-[19px] leading-[1.55] whitespace-pre-line">
        {TYPED.slice(0, count)}
        <span className="hero-cursor ml-0.5 inline-block h-[1.05em] w-[9px] translate-y-[3px] bg-white" aria-hidden="true" />
      </p>
      <div className="border-b border-dashed border-white/50" />
      <div className="mt-6 grid grid-cols-3 gap-4">
        {[
          ['Persistent', 'state architecture'],
          ['Validation', 'in progress'],
          ['Metrics', 'pending'],
        ].map(([big, small]) => (
          <div key={big} className="border-l border-white/25 pl-3 first:border-l-0 first:pl-0">
            <p className="text-[17px] font-semibold">{big}</p>
            <p className="mt-1 text-[12px] leading-snug text-white/75">{small}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/20 pt-4 font-mono text-[11px]">
        {['-The', '-model', '-carried', '-the', '-token', '-stream', '-efficiently'].map((chip) => (
          <span key={chip} className="rounded bg-white/15 px-2 py-1">{chip}</span>
        ))}
        <span className="px-1 py-1" aria-hidden="true">|</span>
      </div>
    </div>
  )
}

export function HeroTokenStream() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(true)
  const [scrolling, setScrolling] = useState(false)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { rootMargin: '80px 0px' },
    )
    observer.observe(el)
    let idle: ReturnType<typeof setTimeout>
    const onScroll = () => {
      setScrolling(true)
      clearTimeout(idle)
      idle = setTimeout(() => setScrolling(false), 160)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      clearTimeout(idle)
    }
  }, [])
  const active = inView && !scrolling
  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-white [contain:layout_paint]">
      <TokenBackground active={active} />
      {/* white fade so headline stays legible over ribbons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.88)_34%,rgba(255,255,255,0.25)_58%,rgba(255,255,255,0)_78%)]" />
      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-14 px-6 pt-16 pb-16 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-14 lg:pt-24 lg:pb-24">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#B9D2F5] bg-white/80 px-4 py-2 font-mono text-[12px] tracking-[0.14em] text-[#0B4FE0] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#0B4FE0]" aria-hidden="true" />
              Live token stream
            </p>
            <p className="text-[15px] text-text-secondary">proof of concept</p>
          </div>
          <h1 className="font-display mt-8 text-[clamp(3.2rem,7.2vw,6.4rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-text-primary">
            AI inference,
            <br />
            carried more
            <br />
            <span className="text-[#0B4FE0]">efficiently.</span>
          </h1>
          <p className="mt-8 max-w-[520px] text-[19px] leading-[1.55] text-text-secondary">
            AVIKRAT is researching inference infrastructure that changes how AI
            systems carry context - reducing the memory and compute burden of
            long-running workloads.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link to="/technology" className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[#0B4FE0] px-8 text-[16px] font-medium text-white transition-colors hover:bg-[#0A44C2]">
              Explore the technology <span aria-hidden="true">→</span>
            </Link>
            <Link to="/research" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-border-strong bg-white/85 px-8 text-[16px] font-medium text-text-primary transition-colors hover:border-text-primary">
              <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full border border-text-primary text-[9px]">▶</span>
              Explore the research
            </Link>
          </div>
          <p className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-text-primary">
            {['Proof of concept', 'Validation in progress', 'Jodhpur, India'].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-text-primary text-[10px]">✓</span>
                {item}
              </span>
            ))}
          </p>
        </div>
        <div className="relative z-10 flex lg:justify-end">
          <LiveOutputCard active={inView} />
        </div>
      </div>
      <div className="relative border-t border-border">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-10 lg:px-14">
          <p className="font-mono text-[12px] tracking-[0.12em] text-text-secondary uppercase">
            AVIKRAT - persistent-state AI inference
          </p>
          <p className="flex items-center gap-2 font-mono text-[12px] tracking-[0.12em] text-text-secondary uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Proof of concept · Validation in progress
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
