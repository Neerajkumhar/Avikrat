import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE } from './deploySurface'
import { DeploymentEnquiryForm } from './DeploymentEnquiryForm'
import type { DeploymentConfig } from '../../data/customDeployments'

const GUIDANCE = [
  {
    index: 'A',
    title: 'The workload',
    body: 'What the system does over time — the shape and duration of the work, and where context and state accumulate as it runs.',
  },
  {
    index: 'B',
    title: 'The constraint',
    body: 'The limit you are working against — memory, latency, cost, or the scale at which the system has to run.',
  },
  {
    index: 'C',
    title: 'The question',
    body: 'What you are trying to decide, understand, or build. A precise question is the most useful part of an enquiry.',
  },
]

interface Props {
  config: DeploymentConfig
}

/**
 * Section 07 — the enquiry. Guidance on one side, the real form on the other.
 *
 * The form submits through the shared `submitInquiry` boundary; no credentials
 * are read or sent and no success is ever faked. The note under the guidance
 * states the backend requirement plainly rather than implying a working inbox.
 */
export function DeploymentEnquirySection({ config }: Props) {
  return (
    <TechSectionShell
      id="enquiry"
      index="07"
      label="Start a discussion"
      title={
        <>
          Bring the workload into{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            focus.
          </span>
        </>
      }
      lede="You do not need a formal brief. A clear description of the workload, the constraint, and the question is enough to begin a technical discussion."
      surface={DEPLOY_SURFACE}
    >
      <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12">
        <div className="lg:pt-1">
          <div className="space-y-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.06]">
            {GUIDANCE.map((point) => (
              <article key={point.index} className="bg-[#070914] p-5">
                <span
                  aria-hidden="true"
                  className="font-mono text-[11px] tracking-[0.2em] text-[#398BFF]"
                >
                  {point.index}
                </span>
                <h3 className="mt-3 font-display text-base tracking-[-0.01em] text-[#F7F8FF]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                  {point.body}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-[1.65] text-[#6C7A99] text-pretty">
            Submissions are delivered to AVIKRAT's enquiry endpoint. If you would
            prefer a different channel, the contact page covers general and
            research enquiries.
          </p>
        </div>

        <DeploymentEnquiryForm config={config} />
      </div>
    </TechSectionShell>
  )
}
