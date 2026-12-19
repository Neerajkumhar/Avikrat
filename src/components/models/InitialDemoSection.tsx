import { models } from '../../data/models'
import { Section } from '../layout/Section'

export function InitialDemoSection() {
  const model = models[0]

  const DEMO_STEPS = [
    { label: 'Historical context', detail: 'Enters the architecture', core: false },
    { label: 'Process history', detail: 'Compressed once', core: false },
    { label: 'Persistent state + recent context', detail: 'Retained across steps', core: true },
    { label: 'Next token', detail: 'Decoded from retained state', core: false },
  ]

  return (
    <Section tone="glass" id="initial-demonstration" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            02 — Initial demonstration
          </p>
        </div>

        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.3rem,5.4vw,3.5rem)] lg:text-[clamp(44px,3.8vw,55px)]">
          Qwen3-1.7B × AVIKRAT
        </h2>
        <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
          An initial demonstration exploring persistent-state inference using an existing open-weight language model.
        </p>

        <div className="mt-14 grid gap-6 border-t border-border pt-8 sm:grid-cols-3 lg:mt-16">
          <div>
            <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase">Base model</p>
            <p className="mt-2 text-[15px] leading-snug text-text-primary">{model.baseModel}</p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase">Inference architecture</p>
            <p className="mt-2 bg-clip-text text-[15px] leading-snug font-medium text-accent">AVIKRAT — persistent-state research</p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase">Current stage</p>
            <p className="mt-2 text-[15px] leading-snug text-text-primary">
              Research and validation
              <span className="ml-2 inline-flex items-center gap-2 rounded-[1px] border border-border px-2 py-0.5 align-middle">
                <span aria-hidden="true" className="h-[5px] w-[5px] rounded-[1px] bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]" />
                <span className="font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">Pending validation</span>
              </span>
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-[640px] text-[13px] leading-[1.7] text-text-secondary">
          AVIKRAT is an inference architecture applied to Qwen3-1.7B — it has not
          been trained as a separate language model, and this demonstration is a
          research and validation exercise, not a completed production release.
        </p>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <div className="glass-panel p-8">
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-3">Model · unchanged</p>
            <div className="inline-flex w-full max-w-[280px] justify-center border border-border bg-surface-raised px-8 py-5">
              <p className="font-mono text-[13px] tracking-[0.16em] text-text-primary uppercase">{model.baseModel}</p>
            </div>
            <p className="mt-3 font-mono text-[8px] tracking-[0.18em] text-text-muted uppercase">Open-weight · trained externally</p>
          </div>

          <div className="glass-panel p-8">
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-3">Inference · explored</p>
            <ol className="mt-6 space-y-4">
              {DEMO_STEPS.map((step) => (
                <li key={step.label} className="flex gap-3">
                  <span className={`mt-1 shrink-0 w-4 h-4 rounded-full ${step.core ? 'bg-accent text-accent-contrast' : 'bg-border text-text-primary'} text-[10px] font-medium flex items-center justify-center`}>•</span>
                  <div>
                    <p className={`text-[14px] leading-snug font-medium ${step.core ? 'text-text-primary' : 'text-text-secondary'}`}>{step.label}</p>
                    <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  )
}
