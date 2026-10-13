import { Button } from '../buttons/Button'
import { PortraitPlate } from './PortraitPlate'
import { COMPANY_SURFACE, scrollToId } from './companySurface'

/**
 * Hero — "AVIKRAT / COMPANY".
 *
 * The company's one-line identity, stated by the people who hold it. The
 * headline spans the full measure; beneath it the page splits into the
 * supporting statement and the leadership plate. With no approved founder
 * photography in the project yet, the plate is a designed architectural emblem
 * rather than a synthetic portrait — an honest stand-in for the real image.
 */
export function CompanyHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: COMPANY_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${COMPANY_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${COMPANY_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(57,143,255,0.14),rgba(134,87,255,0.07)_55%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[5px] w-[5px]"
            style={{ backgroundColor: COMPANY_SURFACE.accent, boxShadow: `0 0 12px ${COMPANY_SURFACE.accent}80` }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / COMPANY
          </p>
        </div>

        <h1 className="mt-8 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.9rem,8.4vw,2.7rem)] text-[#F7F8FF] text-balance sm:text-[clamp(2.4rem,6.4vw,3.6rem)] lg:text-[clamp(46px,4.4vw,64px)]">
          Built by people who question{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            how AI works.
          </span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p className="max-w-[620px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              AVIKRAT is an AI inference infrastructure and systems research company
              exploring how persistent-state architectures could make long-context and
              long-running AI workloads more efficient.
            </p>

            <p className="mt-6 max-w-[600px] border-l border-[#398BFF]/50 pl-5 text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              We investigate the systems behind inference: how information is retained,
              how computation evolves over time, and how performance should be measured.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button variant="brand" size="lg" onClick={() => scrollToId('founders')}>
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Meet the Founders
                </span>
              </Button>
              <Button to="/technology" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore Our Technology
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PortraitPlate
              photo="/img/founder-cofounder.webp"
              alt="Neeraj Kumhar and Vipin Sou, co-founders of AVIKRAT"
              caption="Neeraj Kumhar & Vipin Sou"
              aspectClass="aspect-[4/5]"
              className="mx-auto w-full max-w-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
