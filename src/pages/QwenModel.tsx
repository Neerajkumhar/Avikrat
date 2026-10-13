import { useSeo } from '../hooks/useSeo'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'
import { QWEN_SURFACE } from '../components/qwen/qwenSurface'
import { QwenHero } from '../components/qwen/QwenHero'
import { ModelOverviewSection } from '../components/qwen/ModelOverviewSection'
import { InferencePathSection } from '../components/qwen/InferencePathSection'
import { WhyItMattersSection } from '../components/qwen/WhyItMattersSection'
import { EvaluationFrameworkSection } from '../components/qwen/EvaluationFrameworkSection'
import { DemonstrationStatusSection } from '../components/qwen/DemonstrationStatusSection'
import { RelatedResourcesSection } from '../components/qwen/RelatedResourcesSection'

/**
 * Qwen3-1.7B × AVIKRAT — model demonstration 001.
 *
 * The detail page for the first public demonstration: an existing base model
 * paired with AVIKRAT's persistent-state inference research. It separates the
 * two components, diagrams the conceptual inference path, frames the open
 * research questions, maps them to an evaluation framework, and states the
 * current stage honestly. No performance figure, compatibility claim,
 * deployment target, or API is presented anywhere the codebase cannot support
 * it — every metric row reads from `models.ts` and renders through its status.
 */
export default function QwenModel() {
  useSeo({
    title: 'Qwen3-1.7B × AVIKRAT',
    description:
      'A model demonstration exploring persistent-state inference with Qwen3-1.7B as the base model and AVIKRAT as an alternative inference architecture for processing historical context and retaining state across long-running interactions.',
    path: '/models/qwen3-1.7b',
  })

  return (
    <div
      className="flex w-full flex-col text-white"
      style={{ backgroundColor: QWEN_SURFACE.base }}
    >
      <QwenHero />
      <ModelOverviewSection />
      <InferencePathSection />
      <WhyItMattersSection />
      <EvaluationFrameworkSection />
      <DemonstrationStatusSection />
      <RelatedResourcesSection />
      <TechCtaBrand
        eyebrowTitle="07 — Next steps"
        title={
          <>
            Rethink what happens
            <br />
            between tokens.
          </>
        }
        lede="Follow AVIKRAT's work toward more efficient inference for long-running AI systems."
        primary={{ to: '/technology', label: 'Explore the Architecture' }}
        secondary={{ to: '/benchmarks', label: 'View Evaluation Framework' }}
        surface={{ base: QWEN_SURFACE.base, accent: QWEN_SURFACE.accent }}
        titleClassName="text-[clamp(1.25rem,5.4vw,1.5rem)]! sm:text-4xl! lg:text-[clamp(42px,4vw,52px)]!"
      />
    </div>
  )
}
