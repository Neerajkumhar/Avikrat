import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { CompanyHero } from '../components/company/CompanyHero'
import { CompanyIntroSection } from '../components/company/CompanyIntroSection'
import { LeadershipSection } from '../components/company/LeadershipSection'
import { WhyAvikratSection } from '../components/company/WhyAvikratSection'
import { MissionVisionSection } from '../components/company/MissionVisionSection'
import { WhatWereBuildingSection } from '../components/company/WhatWereBuildingSection'
import { CompanyPrinciplesSection } from '../components/company/CompanyPrinciplesSection'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'

export default function Company() {
  useSeo({
    title: `Company — ${brand.name}`,
    description:
      'AVIKRAT is an AI inference infrastructure and systems research company exploring persistent-state architectures for more efficient long-context and long-running AI inference.',
    path: '/company',
  })

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
      <CompanyHero />
      <CompanyIntroSection />
      <LeadershipSection />
      <WhyAvikratSection />
      <MissionVisionSection />
      <WhatWereBuildingSection />
      <CompanyPrinciplesSection />
      <TechCtaBrand
        eyebrowTitle="Next step"
        title="The next step begins with a question."
        lede="Whether you are evaluating inference infrastructure, exploring collaboration, or simply want to understand the architecture, the conversation can start here."
        primary={{ to: '/technology', label: 'Explore Our Technology' }}
        secondary={{ to: '/contact', label: 'Contact AVIKRAT' }}
        titleClassName="text-3xl sm:text-5xl lg:text-[clamp(40px,4.6vw,60px)]"
      />
    </div>
  )
}
