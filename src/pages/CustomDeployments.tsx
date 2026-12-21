import { useState } from 'react'
import { useSeo } from '../hooks/useSeo'
import { DEPLOY_SURFACE } from '../components/customdeployments/deploySurface'
import { DeploymentHero } from '../components/customdeployments/DeploymentHero'
import { WorkloadChallengeSection } from '../components/customdeployments/WorkloadChallengeSection'
import { EngagementModelSection } from '../components/customdeployments/EngagementModelSection'
import { DeploymentArchitectureSection } from '../components/customdeployments/DeploymentArchitectureSection'
import { ConfigurationExplorerSection } from '../components/customdeployments/ConfigurationExplorerSection'
import { ValidationSection } from '../components/customdeployments/ValidationSection'
import { ResearchFoundationSection } from '../components/customdeployments/ResearchFoundationSection'
import { DeploymentEnquirySection } from '../components/customdeployments/DeploymentEnquirySection'
import { FaqSection } from '../components/customdeployments/FaqSection'
import { DeploymentFinalCta } from '../components/customdeployments/DeploymentFinalCta'
import {
  EMPTY_DEPLOYMENT_CONFIG,
  type DeploymentConfig,
} from '../data/customDeployments'

/**
 * Custom Deployments — the workload-first offering page.
 *
 * The configuration a visitor builds in section 04 is held here and threaded
 * into the enquiry form (section 07), so the technical answers they chose are
 * the ones they submit. Every section is framed as a proposed engagement and an
 * investigation — no measured results, no guaranteed integrations.
 *
 * BACKEND NOTE: the form submits through `src/services/submitInquiry.ts`, which
 * POSTs JSON to `VITE_CONTACT_ENDPOINT` (default `/api/contact`). That endpoint
 * is the required integration; until it exists the form reports a recoverable
 * error and keeps the visitor's input rather than faking a send.
 */
export default function CustomDeployments() {
  useSeo({
    title: 'Custom Deployments',
    description:
      'Custom inference deployments designed around the workload, the constraints, and the evidence that matters — for long-context and long-running AI systems.',
    path: '/customdeployments',
  })

  const [config, setConfig] = useState<DeploymentConfig>(EMPTY_DEPLOYMENT_CONFIG)

  function handleConfigChange(key: keyof DeploymentConfig, value: string) {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div
      className="flex w-full flex-col text-text-primary"
      style={{ backgroundColor: DEPLOY_SURFACE.base }}
    >
      <DeploymentHero />
      <WorkloadChallengeSection />
      <EngagementModelSection />
      <DeploymentArchitectureSection />
      <ConfigurationExplorerSection config={config} onChange={handleConfigChange} />
      <ValidationSection />
      <ResearchFoundationSection />
      <DeploymentEnquirySection config={config} />
      <FaqSection />
      <DeploymentFinalCta />
    </div>
  )
}
