import { Button } from '../buttons/Button'
import { Section } from '../layout/Section'

export function CompanyHero() {
  return (
    <Section id="company-hero" className="pt-20 pb-16">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            AVIKRAT / COMPANY
          </p>
        </div>

        <h1 className="mt-8 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.9rem,8.4vw,2.7rem)] text-text-primary text-balance sm:text-[clamp(2.4rem,6.4vw,3.6rem)] lg:text-[clamp(46px,4.4vw,64px)]">
          Built by people who question{' '}
          <span className="text-accent">how AI works.</span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p className="max-w-[620px] text-[15px] leading-[1.7] text-text-secondary text-pretty sm:text-base">
              AVIKRAT is an AI inference infrastructure and systems research company
              exploring how persistent-state architectures could make long-context and
              long-running AI workloads more efficient.
            </p>

            <p className="mt-6 max-w-[600px] border-l border-accent/50 pl-5 text-sm leading-[1.75] text-text-secondary text-pretty sm:text-[15px]">
              We investigate the systems behind inference: how information is retained,
              how computation evolves over time, and how performance should be measured.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Contact AVIKRAT
                </span>
              </Button>
              <Button to="/technology" variant="glass" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore Our Technology
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel p-8 mx-auto w-full max-w-[420px] aspect-[4/5]">
              <img
                src="/img/founder-cofounder.webp"
                alt="Neeraj Kumhar and Vipin Sou, co-founders of AVIKRAT"
                width={1122}
                height={1402}
                className="w-full h-full object-cover rounded-xl"
              />
              <p className="mt-4 font-mono text-xs tracking-[0.2em] text-text-muted uppercase text-center">
                Neeraj Kumhar &amp; Vipin Sou
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
