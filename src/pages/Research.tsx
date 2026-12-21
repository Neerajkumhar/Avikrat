import { useSeo } from '../hooks/useSeo'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'
import { RESEARCH_SURFACE } from '../components/research/researchSurface'
import { ResearchHero } from '../components/research/ResearchHero'
import { CentralQuestionSection } from '../components/research/CentralQuestionSection'
import { ResearchPillarsSection } from '../components/research/ResearchPillarsSection'
import { ExperimentalProcessSection } from '../components/research/ExperimentalProcessSection'
import { ResearchStatusSection } from '../components/research/ResearchStatusSection'
import { ResearchEvaluationSection } from '../components/research/ResearchEvaluationSection'
import { InitialDemonstrationSection } from '../components/research/InitialDemonstrationSection'
import { ResearchNotesSection } from '../components/research/ResearchNotesSection'
import { IconSheetFigure, StateFlowMotif } from '../components/graphics/StateMotif'

/**
 * Research — the programme behind the architecture.
 *
 * The page frames AVIKRAT's direction as an open architectural question, states
 * the four pillars it intends to measure, walks the experimental process with
 * its true current status, and gives the evaluation dimensions, the initial
 * Qwen3-1.7B demonstration, and the (still-unpublished) documentation their
 * honest footing. Every status and list item reads from the project's own data
 * — no figure, milestone, or publication is asserted that the repository cannot
 * support.
 */
export default function Research() {
  useSeo({
    title: 'Research',
    description:
      "AVIKRAT's research direction: whether persistent-state architectures can make long-context and long-running AI inference more memory- and cost-efficient — the pillars, the experimental process, the evaluation framework, and the honest state of the work.",
    path: '/research',
  })

  return (
    <div
      className="flex w-full flex-col text-text-primary"
      style={{ backgroundColor: RESEARCH_SURFACE.base }}
    >
      <ResearchHero />
      <CentralQuestionSection />
      <ResearchPillarsSection />
      <div className="bg-white"><IconSheetFigure src="/img/08-research-icons.png" alt="" caption="Research areas: state, memory, long context, edge, agents and evaluation." /><StateFlowMotif className="mx-auto w-full max-w-[720px] px-6 pb-10" /></div>
      <ExperimentalProcessSection />
      <ResearchStatusSection />
      <ResearchEvaluationSection />
      <InitialDemonstrationSection />
      <ResearchNotesSection />
      <TechCtaBrand
        eyebrowTitle="08 — Next steps"
        title={
          <>
            Follow the architecture.
            <br />
            Question the results.
          </>
        }
        lede="Explore the technology, examine the evaluation framework, and follow AVIKRAT's progress toward more efficient inference."
        primary={{ to: '/technology', label: 'Explore Technology' }}
        secondary={{ to: '/benchmarks', label: 'View Benchmarks' }}
        titleClassName="text-[clamp(1.3rem,5.6vw,1.6rem)]! sm:text-4xl! lg:text-[clamp(38px,3.2vw,46px)]!"
      />
    </div>
  )
}
