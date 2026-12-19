import type { ReactNode } from 'react'
import { models } from '../../data/models'
import { Button } from '../buttons/Button'
import { Section } from '../layout/Section'

export function DemonstrationSection() {
  const model = models[0]

  return (
    <Section tone="glass" id="demonstration" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            05 — Demonstration
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)] lg:text-[clamp(46px,3.6vw,57px)]">
          Qwen3-1.7B × AVIKRAT
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          Qwen3-1.7B is an existing open-weight language model. AVIKRAT is the
          inference architecture applied to it as a research vehicle — not the underlying model.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <ol className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-4">
              <li className="relative min-w-0">
                <article className="h-full rounded-xl border border-border bg-surface-raised p-5 sm:p-6">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase sm:text-[10px]">Base model</p>
                  <h3 className="mt-3 font-display text-xl leading-none font-normal text-text-primary sm:text-2xl">{model.baseModel}</h3>
                  <p className="mt-3 text-[13px] leading-[1.6] text-text-secondary">Open-weight language model with {model.parameters.value} parameters.</p>
                </article>
              </li>

              <li className="min-w-0">
                <div className="h-full rounded-xl border border-accent/25 bg-accent/5 p-5 sm:p-6">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-accent uppercase sm:text-[10px]">Research architecture</p>
                  <h3 className="mt-3 font-display text-xl leading-none font-normal text-accent bg-clip-text text-transparent sm:text-2xl">AVIKRAT</h3>
                  <p className="mt-3 text-[13px] leading-[1.6] text-text-secondary">Persistent-state inference applied to the base model.</p>
                </div>
              </li>

              <li className="min-w-0">
                <article className="h-full rounded-xl border border-border bg-surface-raised p-5 sm:p-6">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase sm:text-[10px]">Current stage</p>
                  <h3 className="mt-3 font-display text-xl leading-none font-normal text-text-primary sm:text-2xl">Research &amp; validation</h3>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-[1px] border border-border px-2 py-1">
                    <span aria-hidden="true" className="h-[5px] w-[5px] rounded-[1px] bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]" />
                    <span className="font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">Pending validation</span>
                  </div>
                </article>
              </li>
            </ol>

            <p className="mt-6 max-w-[560px] text-[13px] leading-[1.7] text-text-secondary">
              {model.summary} Each metric below will report AVIKRAT's inference
              against a conventional baseline with the same model.
            </p>

            <div className="mt-8">
              <Button to="/models" variant="glass" size="md">
                <span className="font-display text-[10px] tracking-[0.2em] uppercase">Explore the model</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel p-6 md:p-8">
            <div className="border-b border-border px-4 py-3 sm:px-5">
              <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase sm:text-[10px]">Model sheet</p>
            </div>
            <dl className="divide-y divide-border">
              <SheetRow label="Name"><span className="text-sm text-text-primary">{model.name}</span></SheetRow>
              <SheetRow label="Architecture"><span className="text-sm text-text-primary">{model.architecture}</span></SheetRow>
              <SheetRow label="Base model"><span className="text-sm text-text-primary">{model.baseModel}</span></SheetRow>
              <SheetRow label="Parameters"><ModelStatusTag>{model.parameters.value}</ModelStatusTag></SheetRow>
              <SheetRow label="Context length"><ModelStatusTag>Pending validation</ModelStatusTag></SheetRow>
              <SheetRow label="Benchmark status"><ModelStatusTag>Pending validation</ModelStatusTag></SheetRow>
            </dl>
          </div>
        </div>
      </div>
    </Section>
  )
}

function SheetRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
      <dt className="font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase sm:text-[10px]">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  )
}

function ModelStatusTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[1px] border border-border px-2 py-1">
      <span aria-hidden="true" className="h-[5px] w-[5px] rounded-[1px] bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]" />
      <span className="font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">{children}</span>
    </span>
  )
}
