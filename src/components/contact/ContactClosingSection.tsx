import { Section } from '../layout/Section'

export function ContactClosingSection() {
  return (
    <Section tone="glass" className="pt-24 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
            <p className="font-mono text-[10px] tracking-[0.28em] text-accent uppercase">04 — Next steps</p>
            <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl leading-[1.06] font-normal tracking-[-0.02em] text-text-primary text-balance sm:text-4xl lg:text-[clamp(40px,3.6vw,52px)]">
            Good systems begin with better questions.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-[1.7] text-text-secondary text-pretty sm:text-[15px]">
            If you have read this far and still have a question, that is usually
            the one worth asking. A precise problem makes a better conversation.
          </p>

          <div className="mt-11 flex items-center justify-center">
            <a href="mailto:contact@avikrat.com" className="btn-solid px-8 py-3.5 text-sm font-medium text-accent-contrast">
              Get in Touch →
            </a>
          </div>

          <div className="mx-auto mt-16 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="h-[5px] w-[5px] rounded-full bg-accent" />
            <span className="h-px flex-1 bg-border" />
          </div>
        </div>
      </div>
    </Section>
  )
}
