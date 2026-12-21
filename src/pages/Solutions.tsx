import { useSeo } from '../hooks/useSeo'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'
import { SOLUTIONS_SURFACE } from '../components/solutions/solutionsSurface'
import { SolutionsHero } from '../components/solutions/SolutionsHero'
import { WorkloadAreasSection } from '../components/solutions/WorkloadAreasSection'
import { WorkloadComparisonSection } from '../components/solutions/WorkloadComparisonSection'
import { AudiencesSection } from '../components/solutions/AudiencesSection'
import { EvaluationFrameworkSection } from '../components/solutions/EvaluationFrameworkSection'
import { StartingPointSection } from '../components/solutions/StartingPointSection'
import { ComparisonBarsMotif, IconSheetFigure } from '../components/graphics/StateMotif'

/**
 * Solutions — where the inference architecture may matter.
 *
 * The page names four workload areas as places where efficient inference is
 * relevant, contrasts the conventional path with the AVIKRAT direction,
 * addresses the teams for whom the question matters, states the dimensions any
 * claim would have to survive, and points at the Qwen3-1.7B starting point.
 * Every claim is framed as investigation; every status is read from the data
 * sources and currently reads "Pending validation".
 */
export default function Solutions() {
  useSeo({
    title: 'Solutions',
    description:
      "Where AVIKRAT's persistent-state inference research may apply: long-running agents, long-context applications, memory-constrained inference, and continuous AI systems — areas of investigation, evaluated against an honest measurement framework.",
    path: '/solutions',
  })

  return (
    <div
      className="flex w-full flex-col text-text-primary"
      style={{ backgroundColor: SOLUTIONS_SURFACE.base }}
    >
      <SolutionsHero />
      <WorkloadAreasSection />
      <div className="bg-white"><IconSheetFigure src="/img/09-solutions-icons.svg" alt="" caption="Workload areas under investigation: agents, enterprise, edge and real-time systems." /><ComparisonBarsMotif className="mx-auto w-full max-w-[720px] px-6 pb-10" /></div>
      <WorkloadComparisonSection />
      <AudiencesSection />
      <EvaluationFrameworkSection />
      <StartingPointSection />
      <TechCtaBrand
        eyebrowTitle="06 — Next steps"
        title={
          <>
            Efficiency is a question.
            <br />
            Evidence is the answer.
          </>
        }
        lede="Explore the technology behind AVIKRAT's approach, examine the evaluation framework, or read the research direction behind the work."
        primary={{ to: '/technology', label: 'Explore the Technology' }}
        secondary={{ to: '/research', label: 'Read the Research' }}
        titleClassName="text-[clamp(1.3rem,5.6vw,1.6rem)]! sm:text-4xl! lg:text-[clamp(38px,3.2vw,46px)]!"
      />
    </div>
  )
}
