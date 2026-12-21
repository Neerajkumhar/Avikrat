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

export default function Home() {
  useSeo({
    title: 'AVIKRAT - Persistent-state AI inference',
    description: brand.supportingStatement,
    path: '/',
  })

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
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
