import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { HeroSection } from '../components/home/HeroSection'
import { ProblemSection } from '../components/home/ProblemSection'
import { InsightSection } from '../components/home/InsightSection'
import { TechnologySection } from '../components/home/TechnologySection'
import { DeploymentSection } from '../components/home/DeploymentSection'
import { BenchmarksSection } from '../components/home/BenchmarksSection'
import { ApplicationsSection } from '../components/home/ApplicationsSection'
import { ResearchSection } from '../components/home/ResearchSection'
import { RoadAheadSection } from '../components/home/RoadAheadSection'
import { CompanySection } from '../components/home/CompanySection'
import { FinalCtaSection } from '../components/home/FinalCtaSection'

/**
 * The homepage is one continuous argument, and the order is fixed:
 * problem → insight → technology → deployment → benchmarks → applications →
 * research → expansion → company → CTA. Each section hands off to the next,
 * which is why they are composed here rather than routed.
 */
export default function Home() {
  useSeo({
    title: brand.name,
    description: brand.positioning,
    path: '/',
  })

  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <ProblemSection />
      <InsightSection />
      <TechnologySection />
      <DeploymentSection />
      <BenchmarksSection />
      <ApplicationsSection />
      <ResearchSection />
      <RoadAheadSection />
      <CompanySection />
      <FinalCtaSection />
    </div>
  )
}
