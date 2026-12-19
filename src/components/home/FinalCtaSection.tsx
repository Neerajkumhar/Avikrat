import { Button } from '../buttons/Button'
import { Section } from '../layout/Section'

export function FinalCtaSection() {
  return (
    <Section tone="sunken" id="cta" className="pt-24 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
            <p className="font-mono text-[10px] tracking-[0.28em] text-accent uppercase">
              10 — Work with AVIKRAT
            </p>
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
          </div>

          <h2 className="font-display text-4xl leading-[1.0] font-normal tracking-[-0.03em] text-text-primary text-balance sm:text-6xl lg:text-[clamp(56px,7vw,88px)]">
            Build more efficient AI.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-6 text-text-secondary text-pretty sm:text-base sm:leading-7">
            Explore the architecture, evaluate the approach, and follow the work
            toward more efficient inference.
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" className="w-auto">
              <span className="font-display uppercase tracking-[0.22em] text-xs">
                Discuss the Research
              </span>
            </Button>
            <Button to="/technology" variant="glass" size="lg" className="w-auto">
              <span className="font-display uppercase tracking-[0.22em] text-xs">
                Explore the Technology
              </span>
            </Button>
          </div>

          <div className="mx-auto mt-16 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-px flex-1 bg-border" />
          </div>
        </div>
      </div>
    </Section>
  )
}
