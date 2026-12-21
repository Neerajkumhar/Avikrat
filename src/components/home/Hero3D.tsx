import { useEffect, useRef } from 'react'

/**
 * Interactive 3D hero scene (pure CSS 3D, no WebGL / no extra bundle).
 *
 * Left: a tall, slightly messy stack of translucent history slabs that keeps
 * growing - conventional inference reprocessing the entire history.
 * Right: one compact solid blue persistent-state core with small state chips
 * orbiting it.
 *
 * Mouse move tilts the whole stage (lerped via rAF); idle float + orbit run
 * on CSS animations. prefers-reduced-motion disables all movement.
 */

type BoxProps = {
  w: number
  h: number
  d: number
  x: number
  y: number
  z?: number
  rotateY?: number
  rotateZ?: number
  faces: { front: string; top: string; side: string }
  border?: string
  opacity?: number
}

function Box({ w, h, d, x, y, z = 0, rotateY = 0, rotateZ = 0, faces, border = 'rgba(29,29,31,0.28)', opacity = 1 }: BoxProps) {
  const face = (bg: string, transform: string, fw: number, fh: number): React.CSSProperties => ({
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: fw,
    height: fh,
    marginLeft: -fw / 2,
    marginTop: -fh / 2,
    background: bg,
    border: `1px solid ${border}`,
    transform,
    backfaceVisibility: 'hidden',
  })
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 0,
        height: 0,
        opacity,
        transformStyle: 'preserve-3d',
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
      }}
    >
      <div style={face(faces.front, `translateZ(${d / 2}px)`, w, h)} />
      <div style={face(faces.front, `rotateY(180deg) translateZ(${d / 2}px)`, w, h)} />
      <div style={face(faces.side, `rotateY(90deg) translateZ(${w / 2}px)`, d, h)} />
      <div style={face(faces.side, `rotateY(-90deg) translateZ(${w / 2}px)`, d, h)} />
      <div style={face(faces.top, `rotateX(90deg) translateZ(${h / 2}px)`, w, d)} />
      <div style={face(faces.side, `rotateX(-90deg) translateZ(${h / 2}px)`, w, d)} />
    </div>
  )
}

const SLAB = { front: 'repeating-linear-gradient(to bottom, #FFFFFF 0 7px, #E8E8ED 7px 8px)', top: '#D8DEE8', side: '#B9C2D0' }
const SLAB_ALT = { front: 'repeating-linear-gradient(to bottom, #F0F4FA 0 7px, #D6E2F2 7px 8px)', top: '#C4D3E8', side: '#9FB4CC' }
const CORE = { front: '#0071E3', top: '#2E8CE8', side: '#005DB8' }

// history stack: bottom -> top, slight offsets/rotations for the "messy" feel
const SLABS = [
  { y: 150, x: -6, r: -1.5 },
  { y: 118, x: 8, r: 1 },
  { y: 86, x: -12, r: -2 },
  { y: 54, x: 4, r: 1.5 },
  { y: 22, x: -4, r: -1 },
  { y: -10, x: 12, r: 2 },
  { y: -42, x: -10, r: -2.5 },
  { y: -74, x: 6, r: 1 },
  { y: -106, x: -2, r: -1.5 },
  { y: -138, x: 10, r: 2.5 },
]

export function Hero3D() {
  const stageRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const scaleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const tilt = tiltRef.current
    const scaler = scaleRef.current
    if (!stage || !tilt || !scaler) return

    const applyScale = () => {
      const s = Math.min(stage.clientWidth / 820, 1.05)
      scaler.style.transform = `scale(${s})`
    }
    applyScale()
    const ro = new ResizeObserver(applyScale)
    ro.observe(stage)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return () => ro.disconnect()

    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let raf = 0
    const loop = () => {
      curX += (targetX - curX) * 0.06
      curY += (targetY - curY) * 0.06
      tilt.style.transform = `rotateX(${-12 + curX}deg) rotateY(${-18 + curY}deg)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      targetY = ((e.clientX - r.left) / r.width - 0.5) * 16
      targetX = -((e.clientY - r.top) / r.height - 0.5) * 10
    }
    const onLeave = () => {
      targetX = 0
      targetY = 0
    }
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={stageRef}
      role="img"
      aria-label="3D comparison: on the left a tall stack of history blocks grows every turn under conventional inference; on the right AVIKRAT carries one compact persistent-state core instead."
      className="hero3d relative mx-auto aspect-[5/4] w-full max-w-[980px] overflow-hidden rounded-[20px] bg-white select-none sm:aspect-[16/9]"
      style={{ perspective: '1200px', touchAction: 'pan-y' }}
    >
      {/* floor grid */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[38%]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(29,29,31,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(29,29,31,0.07) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          transform: 'rotateX(62deg) scale(1.6)',
          transformOrigin: 'bottom',
          maskImage: 'linear-gradient(to top, black 55%, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black 55%, transparent)',
        }}
      />
      {/* ground shadows */}
      <div aria-hidden="true" className="absolute bottom-[13%] left-[13%] h-8 w-[30%] rounded-[50%] bg-black/15 blur-xl" />
      <div aria-hidden="true" className="absolute right-[16%] bottom-[15%] h-7 w-[20%] rounded-[50%] bg-[#0071E3]/25 blur-xl" />

      <div ref={scaleRef} className="absolute inset-0" style={{ transformOrigin: 'center' }}>
        <div
          ref={tiltRef}
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-12deg) rotateY(-18deg)' }}
        >
          {/* left: history stack */}
          <div className="hero3d-float-slow absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {SLABS.map((s, i) => (
              <Box
                key={i}
                w={250 - i * 3}
                h={30}
                d={190}
                x={-235 + s.x}
                y={s.y}
                rotateZ={s.r}
                rotateY={-14}
                faces={i % 2 ? SLAB_ALT : SLAB}
                opacity={0.75 + (i / SLABS.length) * 0.25}
              />
            ))}
            {/* next slab arriving on top */}
            <div className="hero3d-arrive absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
              <Box w={222} h={26} d={168} x={-228} y={-178} rotateZ={-2} faces={{ front: 'rgba(0,113,227,0.14)', top: 'rgba(0,113,227,0.2)', side: 'rgba(0,113,227,0.16)' }} border="rgba(0,113,227,0.45)" />
            </div>
          </div>

          {/* arrow between worlds */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[34px] font-light text-[#0071E3]"
            style={{ transform: 'translate(-50%,-50%) translateZ(60px)' }}
          >
            →
          </div>

          {/* right: persistent-state core + orbit */}
          <div className="hero3d-float absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            <Box w={150} h={150} d={150} x={235} y={55} faces={CORE} border="rgba(0,93,184,0.6)" />
            <Box w={54} h={54} d={54} x={392} y={-72} z={40} rotateY={24} faces={{ front: '#1D1D1F', top: '#3A3A3C', side: '#000000' }} border="rgba(0,0,0,0.5)" />
            <Box w={36} h={36} d={36} x={112} y={-18} z={70} rotateY={-18} faces={{ front: '#7FB8F0', top: '#A8CFF5', side: '#4A90D9' }} border="rgba(0,93,184,0.4)" />
            {[
              { label: 'state', x: 118, y: 118, z: 95 },
              { label: 'context', x: 352, y: 96, z: 80 },
              { label: 'memory', x: 330, y: -96, z: 60 },
              { label: 'turn n+1', x: 128, y: -84, z: 85 },
            ].map((chip, i) => (
              <span
                key={chip.label}
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 rounded-full border border-[#0071E3]/35 bg-white px-3 py-1 font-mono text-[11px] tracking-[0.08em] whitespace-nowrap text-[#005DB8] shadow-sm"
                style={{
                  transform: `translate(-50%,-50%) translate3d(${chip.x}px, ${chip.y}px, ${chip.z}px)`,
                }}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* readable HTML labels */}
      <div className="absolute top-4 left-4 max-w-[46%] sm:top-6 sm:left-6">
        <p className="font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">Conventional inference</p>
        <p className="mt-1 text-[13px] leading-snug font-medium text-text-primary sm:text-[15px]">
          Entire history, reprocessed every turn
        </p>
      </div>
      <div className="absolute top-4 right-4 max-w-[46%] text-right sm:top-6 sm:right-6">
        <p className="font-mono text-[10px] tracking-[0.16em] text-[#0071E3] uppercase">AVIKRAT</p>
        <p className="mt-1 text-[13px] leading-snug font-medium text-text-primary sm:text-[15px]">
          One compact persistent state
        </p>
      </div>
      <p className="absolute right-4 bottom-3 hidden font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase sm:right-6 sm:block">
        Move to tilt
      </p>
    </div>
  )
}
