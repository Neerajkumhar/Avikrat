import { useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { models } from '../../data/models'
import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { BM_SURFACE } from './benchmarksSurface'

interface Stage {
  label: string
  detail: string
  core?: boolean
}

const STAGES: readonly Stage[] = [
  {
    label: 'Base model',
    detail: `Open-weight — ${models[0].baseModel}`,
  },
  {
    label: 'Historical context',
    detail: 'Processed once',
  },
  {
    label: 'Persistent state',
    detail: 'Compact · bounded',
    core: true,
  },
  {
    label: 'Recent local context',
    detail: 'Active decoding window',
  },
  {
    label: 'Next token',
    detail: 'Generated from retained state',
  },
]

/**
 * Section 05 — the research vehicle, shown as a five-stage flow.
 *
 * The diagram threads a single rail (base model → history → persistent state →
 * local context → next token). The base model sits in it as a distinct, muted
 * station — the carrier — while the AVIKRAT stages carry the electric accent.
 * Status tags read from the (pending) model data; the demonstration is labelled
 * research and validation, never a production release.
 */
export function BenchDemoSection() {
  const model = models[0]
  const railRef = useRef<HTMLDivElement>(null)
  const railReveal = useReveal(railRef)

  return (
    <TechSectionShell
      id="demonstration"
      index="05"
      label="Demonstration"
      title="Qwen3-1.7B × AVIKRAT"
      titleClassName="lg:text-[clamp(46px,3.6vw,57px)]"
      lede="The initial demonstration explores persistent-state inference with an existing open-weight language model. Qwen3-1.7B is the carrier; AVIKRAT is the inference architecture applied to it — they are not the same thing."
      surface={BM_SURFACE}
    >
      <div ref={railRef} className={`${railReveal}`}>
        {/* Desktop: one horizontal rail through five stations */}
        <div className="relative hidden lg:block">
          <div aria-hidden="true" className="absolute top-[4px] right-0 left-0 h-px bg-white/10" />
          <div
            aria-hidden="true"
            className="absolute top-[4px] right-0 left-0 h-px opacity-60"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, ${BM_SURFACE.accent}59 0 5px, transparent 5px 15px)`,
            }}
          />
          <ol className="relative grid grid-cols-5">
            {STAGES.map((stage) => (
              <li key={stage.label} className="px-4">
                <span
                  aria-hidden="true"
                  className={`relative z-10 mx-auto block h-[9px] w-[9px] rounded-[1px] border ${
                    stage.core
                      ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_14px_rgba(57,143,255,0.75)]'
                      : stage === STAGES[0]
                        ? 'border-[#8E9AB2] bg-[#39415A]'
                        : 'border-[#398BFF]/60 bg-[#0D1020]'
                  }`}
                />
                <p
                  className={`mt-7 font-mono text-[10px] tracking-[0.18em] uppercase ${
                    stage.core ? 'text-[#9FB3FF]' : 'text-[#6C7A99]'
                  }`}
                >
                  {stage.label}
                </p>
                <p className="mt-2 max-w-[180px] text-[13px] leading-[1.55] text-[#A1A9BF]">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile: the rail turns vertical */}
        <div className="relative lg:hidden">
          <div aria-hidden="true" className="absolute top-1 bottom-1 left-[4px] w-px bg-white/10" />
          <ol className="space-y-8 pl-7">
            {STAGES.map((stage) => (
              <li key={stage.label} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-[3px] -left-7 h-[9px] w-[9px] rounded-[1px] border ${
                    stage.core
                      ? 'border-transparent bg-gradient-to-br from-[#398BFF] to-[#8657FF] shadow-[0_0_14px_rgba(57,143,255,0.75)]'
                      : stage === STAGES[0]
                        ? 'border-[#8E9AB2] bg-[#39415A]'
                        : 'border-[#398BFF]/60 bg-[#0D1020]'
                  }`}
                />
                <p
                  className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                    stage.core ? 'text-[#9FB3FF]' : 'text-[#6C7A99]'
                  }`}
                >
                  {stage.label}
                </p>
                <p className="mt-1.5 max-w-[340px] text-[13px] leading-[1.55] text-[#A1A9BF]">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Model vs architecture — the distinction kept explicit */}
      <div className="mt-12 grid gap-6 border-t border-white/[0.06] pt-8 sm:grid-cols-3 lg:mt-14">
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Language model
          </p>
          <p className="mt-2 text-[15px] leading-snug text-[#F7F8FF]">
            {model.baseModel} — open-weight, trained externally
          </p>
        </div>
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Inference architecture
          </p>
          <p className="mt-2 bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-[15px] leading-snug font-medium text-transparent">
            AVIKRAT — persistent-state inference
          </p>
        </div>
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Stage
          </p>
          <p className="mt-2 text-[15px] leading-snug text-[#F7F8FF]">
            Research &amp; validation
            <span className="ml-2 inline-flex items-center gap-2 rounded-[1px] border border-[#B9A45C]/40 bg-[#B9A45C]/[0.06] px-2 py-0.5 align-middle">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px] rounded-[1px] bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]"
              />
              <span className="font-mono text-[9px] tracking-[0.14em] text-[#C9B368] uppercase">
                Pending validation
              </span>
            </span>
          </p>
        </div>
      </div>

      <p className="mt-6 max-w-[640px] text-[13px] leading-[1.7] text-[#6C7A99]">
        {model.summary} This demonstration is a research and validation exercise,
        not a completed production release.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Button to="/technology" variant="brand" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            Explore the Technology
          </span>
        </Button>
        <Button to="/models/qwen3-1.7b" variant="outline" size="lg">
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            Explore the model
          </span>
        </Button>
      </div>
    </TechSectionShell>
  )
}