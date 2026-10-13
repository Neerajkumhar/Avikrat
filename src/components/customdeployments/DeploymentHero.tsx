import { Button } from '../buttons/Button'
import { DEPLOY_SURFACE, FLOW_PULSE, scrollToId } from './deploySurface'
import { DeploymentStackDiagram } from './DeploymentStackDiagram'

/**
 * Hero — "AVIKRAT / Custom Deployments".
 *
 * The headline states the thesis in three beats — your workload, your
 * constraints, a deployment designed around them — and the page then splits into
 * copy on the left and the deployment-stack instrument on the right, so the
 * first thing a visitor sees is the shape of the system before any prose.
 */
export function DeploymentHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: DEPLOY_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${DEPLOY_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${DEPLOY_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(57,143,255,0.14),rgba(134,87,255,0.07)_55%,transparent_72%)] sm:-right-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[5px] w-[5px]"
            style={{
              backgroundColor: DEPLOY_SURFACE.accent,
              boxShadow: `0 0 12px ${DEPLOY_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / Custom Deployments
          </p>
        </div>

        <div className="mt-8 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <h1 className="font-display font-normal leading-[1.06] tracking-[-0.02em] text-[clamp(1.9rem,7.4vw,2.6rem)] text-[#F7F8FF] text-balance sm:text-[clamp(2.4rem,6vw,3.4rem)] lg:text-[clamp(40px,4vw,58px)]">
              Your workload. Your constraints. A deployment designed{' '}
              <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
                around them.
              </span>
            </h1>

            <p className="mt-8 max-w-[560px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              Inference requirements are shaped by the workload they serve. A
              system that carries state and context over a long horizon does not
              make the same demands as one that answers a single question.
            </p>

            <p className="mt-5 max-w-[600px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              AVIKRAT investigates a persistent-state inference architecture for
              those workloads — and approaches each deployment as a set of
              constraints, an environment, and an evidence requirement to be
              worked through, not a product to be installed.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button variant="brand" size="lg" onClick={() => scrollToId('enquiry')}>
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Discuss Your Deployment
                </span>
              </Button>
              <Button to="/technology" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Technology
                </span>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px]"
                style={{ backgroundColor: DEPLOY_SURFACE.accent }}
              />
              <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
                A proposed engagement framework · not measured results
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <DeploymentStackDiagram />
          </div>
        </div>

        <div className="mt-14 hidden items-center gap-4 lg:flex" aria-hidden="true">
          <span className={`h-px flex-1 bg-[#398BFF33] ${FLOW_PULSE}`} />
          <span className="font-mono text-[8px] tracking-[0.28em] text-[#5D6784] uppercase">
            Workload → architecture → environment → evidence
          </span>
          <span className={`h-px flex-1 bg-[#398BFF33] ${FLOW_PULSE}`} />
        </div>
      </div>
    </section>
  )
}
