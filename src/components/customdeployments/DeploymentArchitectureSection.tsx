import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE } from './deploySurface'
import { DeploymentArchitectureDiagram } from './DeploymentArchitectureDiagram'
import { architectureComponents } from '../../data/customDeployments'

/**
 * Section 03 — the architecture.
 *
 * The diagram, then a legend naming each layer, then the honest qualifier: this
 * is a conceptual view of the approach under investigation, not a finalized
 * topology. The qualifier is deliberately placed after the legend so it reads as
 * part of the explanation, not fine print.
 */
export function DeploymentArchitectureSection() {
  return (
    <TechSectionShell
      id="architecture"
      index="03"
      label="Architecture"
      title={
        <>
          Designed around the system,{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            not just the model.
          </span>
        </>
      }
      lede="The model is one layer. What surrounds it — how context is processed, where state lives, and how the result is measured — is what a deployment is actually designed around."
      surface={DEPLOY_SURFACE}
    >
      <DeploymentArchitectureDiagram />

      <div className="mt-12">
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          Component legend
        </p>
        <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {architectureComponents.map((component) => (
            <div key={component.code} className="flex gap-4">
              <dt className="flex h-7 w-9 shrink-0 items-center justify-center rounded-sm border border-[#242A40] font-mono text-[10px] text-[#9FB3FF]">
                {component.code}
              </dt>
              <dd>
                <span className="font-display text-sm tracking-[-0.01em] text-[#F7F8FF]">
                  {component.title}
                </span>
                <p className="mt-1.5 max-w-[460px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                  {component.body}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-10 max-w-[720px] border-l border-[#398BFF4D] pl-4 text-sm leading-[1.75] text-[#8C95AE] text-pretty">
        Conceptual architecture only. This describes the shape of the approach
        under investigation — not a finalized production topology, a supported
        integration, or a guarantee that a given system can be deployed this way.
      </p>
    </TechSectionShell>
  )
}
