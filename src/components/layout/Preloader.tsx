import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * First-visit preloader: AVIKRAT logo reveal, recreated from Neeraj's
 * reference HTML using the existing /img/logo-optimized.svg (no base64 copies).
 * Icon wipes in, wordmark letters rise one by one, tagline wipes open,
 * the two rules beside the tagline fill as progress lines, then the
 * overlay slides up. Shows once per session; skipped for reduced motion.
 */

// Letter slices of the wordmark inside logo.png, as % of logo width.
const LETTERS: Array<{ left: number; width: number }> = [
  { left: 27.64, width: 11.39 }, // A
  { left: 39.17, width: 10.88 }, // V
  { left: 51.53, width: 2.18 }, // I
  { left: 55.65, width: 9.72 }, // K
  { left: 67.27, width: 10.14 }, // R
  { left: 78.43, width: 11.25 }, // A
  { left: 90.56, width: 9.35 }, // T
]

const SESSION_KEY = 'avikrat-preloader-shown'
const MIN_MS = 2200
const MAX_MS = 3000

type Phase = 'show' | 'done' | 'gone'

function shouldShow(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return false
  } catch {
    /* storage unavailable - still show once */
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return true
}

// Decide in a layout effect (before paint on the client) so the server
// render and the first client render agree (both render nothing) and
// hydration never mismatches, while visitors still never see a flash
// of the page before the overlay on first visit.
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function Preloader() {
  const [phase, setPhase] = useState<Phase>('gone')
  useIsomorphicLayoutEffect(() => {
    if (shouldShow()) setPhase('show')
  }, [])
  const [progress, setProgress] = useState(0)
  const finished = useRef(false)
  const started = useRef(false)

  useEffect(() => {
    if (phase !== 'show' || started.current) return
    started.current = true
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      /* ignore */
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const t0 = performance.now()
    let loaded = document.readyState === 'complete'
    const onLoad = () => {
      loaded = true
    }
    window.addEventListener('load', onLoad)

    const timers: number[] = []
    const finish = () => {
      if (finished.current) return
      finished.current = true
      setProgress(1)
      timers.push(
        window.setTimeout(() => {
          setPhase('done')
          document.body.style.overflow = prevOverflow
          timers.push(window.setTimeout(() => setPhase('gone'), 850))
        }, 300),
      )
    }

    const timer = window.setInterval(() => {
      const t = performance.now() - t0
      const ready = true // never wait on window load - large assets can delay it and trap the visitor
      const p = Math.min(t / MIN_MS, ready ? 1 : 0.9)
      setProgress(p)
      if (p >= 1) {
        window.clearInterval(timer)
        finish()
      }
    }, 50)

    // Failsafe: never trap the visitor behind the overlay.
    timers.push(window.setTimeout(finish, MAX_MS + 1000))

    return () => {
      window.clearInterval(timer)
      window.removeEventListener('load', onLoad)
    }
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div
      className={`avk-pre${phase === 'done' ? ' avk-pre-done' : ''}`}
      role="status"
      aria-label="Loading AVIKRAT"
      style={{ '--p': progress } as React.CSSProperties}
    >
      <div className="avk-pre-logo" aria-hidden="true">
        {/* Icon: wipe in left to right */}
        <img className="avk-pre-img avk-pre-icon" src="/img/logo-optimized.svg" alt="" />
        {/* Wordmark letters: rise one by one */}
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            className="avk-pre-letter"
            style={{ left: `${letter.left}%`, width: `${letter.width}%` }}
          >
            <img
              className="avk-pre-img avk-pre-rise"
              src="/img/logo-optimized.svg"
              alt=""
              style={
                {
                  width: `${10000 / letter.width}%`,
                  left: `${(-letter.left / letter.width) * 100}%`,
                  '--i': i,
                } as React.CSSProperties
              }
            />
          </span>
        ))}
        {/* Tagline: wipe open from centre */}
        <img className="avk-pre-img avk-pre-tag" src="/img/logo-optimized.svg" alt="" />
        {/* Progress rules beside the tagline */}
        <i className="avk-pre-line avk-pre-line-a" />
        <i className="avk-pre-line avk-pre-line-b" />
      </div>
      <style>{`
        .avk-pre{position:fixed;inset:0;z-index:9999;background:#fff;display:grid;place-items:center;transition:transform .8s cubic-bezier(.76,0,.24,1),visibility 0s .8s}
        .avk-pre-done{transform:translateY(-100%);visibility:hidden}
        .avk-pre-logo{position:relative;width:min(86vw,760px);aspect-ratio:6398/906}
        .avk-pre-img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:fill;user-select:none;-webkit-user-drag:none}
        .avk-pre-icon{clip-path:inset(0 100% 0 0);animation:avk-wipe-icon 1.1s cubic-bezier(.65,0,.35,1) .15s forwards}
        @keyframes avk-wipe-icon{to{clip-path:inset(0 74.6% 0 0)}}
        .avk-pre-letter{position:absolute;top:0;height:58%;overflow:hidden}
        .avk-pre-letter .avk-pre-img{height:172.4%;max-width:none}
        .avk-pre-rise{clip-path:inset(0 0 42% 0);transform:translateY(125%);animation:avk-rise .7s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.85s + var(--i)*70ms)}
        @keyframes avk-rise{to{transform:none}}
        .avk-pre-tag{clip-path:inset(58% 50% 0 50%);animation:avk-wipe-tag .9s ease 1.5s forwards}
        @keyframes avk-wipe-tag{to{clip-path:inset(58% 18.6% 0 44.6%)}}
        .avk-pre-line{position:absolute;top:81.9%;height:2.6%;background:rgba(10,10,10,.15)}
        .avk-pre-line::after{content:"";position:absolute;inset:0;background:#0a0a0a;transform:scaleX(var(--p,0));transition:transform .2s linear}
        .avk-pre-line-a{left:27.7%;width:16.4%}
        .avk-pre-line-a::after{transform-origin:right}
        .avk-pre-line-b{left:82.2%;width:17.6%}
        .avk-pre-line-b::after{transform-origin:left}
        @media (prefers-reduced-motion:reduce){.avk-pre{transition:none}.avk-pre-icon,.avk-pre-tag,.avk-pre-rise{animation:none}}
      `}</style>
    </div>
  )
}
