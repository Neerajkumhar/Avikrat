import { Button } from '../buttons/Button'
import { Section } from '../layout/Section'
import { StateBlockStrip } from '../graphics/StateMotif'

export function FinalCtaSection() {
  return (
    <Section tone="default" id="cta">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
            <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
              10 — Work with AVIKRAT
            </p>
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
          </div>

          <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-text-primary text-balance sm:text-6xl lg:text-[clamp(48px,5.5vw,72px)]">
            Build more efficient AI.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-[16px] leading-[1.7] text-text-secondary text-pretty sm:text-[17px]">
            Explore the architecture, evaluate the approach, and follow the work
            toward more efficient inference.
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" className="w-auto">
              Discuss the research
            </Button>
            <Button to="/technology" variant="secondary" size="lg" className="w-auto">
              Explore the technology
            </Button>
          </div>

          <StateBlockStrip className="mx-auto mt-20 w-full max-w-[560px]" />
        </div>
      </div>
    </Section>
  )
}
