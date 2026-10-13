import type { ReactNode } from 'react'
import { useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { models } from '../../data/models'
import { Button } from '../buttons/Button'
import { TechSectionShell } from './TechSectionShell'

/**
 * Section 06 — the research vehicle.
 *
 * The demonstration is one honest sentence: the architecture is applied to an
 * existing open-weight model, so the claim stays separable from the carrier.
 * Status tags read straight from the (pending) model data — nothing invented.
 */
export function DemonstrationSection() {
  const model = models[0]
  const sheetRef = useRef<HTMLDivElement>(null)
  const sheetReveal = useReveal(sheetRef)

  return (
    <TechSectionShell
      id="demonstration"
      index="05"
      label="Demonstration"
      tone="raised"
      title="Qwen3-1.7B × AVIKRAT"
      titleClassName="lg:text-[clamp(46px,3.6vw,57px)]"
      lede="Qwen3-1.7B is an existing open-weight language model. AVIKRAT is the inference architecture applied to it as a research vehicle — not the underlying model."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Flow: base model × architecture × stage */}
        <div className="lg:col-span-7">
          <ol className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-4">
            <li className="relative min-w-0">
              <article className="h-full rounded-[2px] border border-white/[0.06] bg-white/[0.015] px-4 py-5 sm:px-5">
                <p className="font-mono text-[9px] tracking-[0.2em] text-[#67728C] uppercase sm:text-[10px]">
                  Base model
                </p>
                <h3 className="mt-3 font-display text-xl leading-none font-normal text-white sm:text-2xl">
                  {model.baseModel}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.6] text-[#8A96A8]">
                  Open-weight language model with {model.parameters.value}{' '}
                  parameters.
                </p>
              </article>
            </li>

            <li className="min-w-0">
              <div className="h-full rounded-[2px] border border-[#286BFF]/25 bg-[#286BFF]/[0.04] px-4 py-5 sm:px-5">
                <p className="font-mono text-[9px] tracking-[0.2em] text-[#9BB1FF] uppercase sm:text-[10px]">
                  Research architecture
                </p>
                <h3 className="mt-3 bg-gradient-to-r from-[#55A6FF] to-[#8657FF] bg-clip-text font-display text-xl leading-none font-normal text-transparent sm:text-2xl">
                  AVIKRAT
                </h3>
                <p className="mt-3 text-[13px] leading-[1.6] text-[#B9C4DD]">
                  Persistent-state inference applied to the base model.
                </p>
              </div>
            </li>

            <li className="min-w-0">
              <article className="h-full rounded-[2px] border border-white/[0.06] bg-white/[0.015] px-4 py-5 sm:px-5">
                <p className="font-mono text-[9px] tracking-[0.2em] text-[#67728C] uppercase sm:text-[10px]">
                  Current stage
                </p>
                <h3 className="mt-3 font-display text-xl leading-none font-normal text-white sm:text-2xl">
                  Research &amp; validation
                </h3>
                <div className="mt-3 inline-flex items-center gap-2 rounded-[1px] border border-[#2A3350] bg-white/[0.02] px-2 py-1">
                  <span
                    aria-hidden="true"
                    className="h-[5px] w-[5px] rounded-[1px] bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]"
                  />
                  <span className="font-mono text-[9px] tracking-[0.14em] text-[#B9C4DD] uppercase">
                    Pending validation
                  </span>
                </div>
              </article>
            </li>
          </ol>

          <p className="mt-6 max-w-[560px] text-[13px] leading-[1.7] text-[#67728C]">
            {model.summary} Each metric below will report AVIKRAT's inference
            against a conventional baseline with the same model.
          </p>

          <div className="mt-8">
            <Button to="/models/qwen3-1.7b" variant="outline" size="md">
              <span className="font-display text-[10px] tracking-[0.2em] uppercase">
                Explore the model
              </span>
            </Button>
          </div>
        </div>

        {/* Model sheet */}
        <div className="lg:col-span-5">
          <div
            ref={sheetRef}
            className={`rounded-[2px] border border-white/[0.06] ${sheetReveal}`}
          >
            <div className="border-b border-white/[0.06] px-4 py-3 sm:px-5">
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#67728C] uppercase sm:text-[10px]">
                Model sheet
              </p>
            </div>
            <dl className="divide-y divide-white/[0.05]">
              <SheetRow label="Name">
                <span className="text-sm text-white">{model.name}</span>
              </SheetRow>
              <SheetRow label="Architecture">
                <span className="text-sm text-white">{model.architecture}</span>
              </SheetRow>
              <SheetRow label="Base model">
                <span className="text-sm text-white">{model.baseModel}</span>
              </SheetRow>
              <SheetRow label="Parameters">
                <ModelStatusTag status={model.parameters.status}>
                  {model.parameters.value}
                </ModelStatusTag>
              </SheetRow>
              <SheetRow label="Context length">
                <ModelStatusTag status={model.contextLength.status}>
                  Pending validation
                </ModelStatusTag>
              </SheetRow>
              <SheetRow label="Benchmark status">
                <ModelStatusTag status={model.benchmarkStatus}>
                  Pending validation
                </ModelStatusTag>
              </SheetRow>
            </dl>
          </div>
        </div>
      </div>
    </TechSectionShell>
  )
}

function SheetRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
      <dt className="font-mono text-[9px] tracking-[0.18em] text-[#5D6784] uppercase sm:text-[10px]">
        {label}
      </dt>
      <dd className="text-right">{children}</dd>
    </div>
  )
}

function ModelStatusTag({
  status,
  children,
}: {
  status: string
  children: ReactNode
}) {
  const available = status === 'available'
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[1px] border px-2 py-1 ${
        available
          ? 'border-emerald-400/30 bg-emerald-400/[0.06] text-emerald-300'
          : 'border-[#2A3350] bg-white/[0.02] text-[#B9C4DD]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-[5px] w-[5px] rounded-[1px] ${
          available
            ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
            : 'bg-[#B9A45C] shadow-[0_0_8px_rgba(185,164,92,0.7)]'
        }`}
      />
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">
        {children}
      </span>
    </span>
  )
}