import { useSeo } from '../hooks/useSeo'
import { COMPANY_SURFACE } from '../components/company/companySurface'
import { CompanyHero } from '../components/company/CompanyHero'
import { CompanyIntroSection } from '../components/company/CompanyIntroSection'
import { LeadershipSection } from '../components/company/LeadershipSection'
import { WhyAvikratSection } from '../components/company/WhyAvikratSection'
import { MissionVisionSection } from '../components/company/MissionVisionSection'
import { WhatWereBuildingSection } from '../components/company/WhatWereBuildingSection'
import { CompanyPrinciplesSection } from '../components/company/CompanyPrinciplesSection'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'

/**
 * Company — who AVIKRAT is.
 *
 * The company's identity and research thesis, the people building it, why the
 * inference layer is the problem worth working on, what is being built, and the
 * principles that govern the work.
 *
 * HONESTY: leadership content comes from `src/data/leadership.ts`. No verified
 * founder or co-founder names, portraits, biographies, or profile URLs exist in
 * this repository, so the leadership section renders a designed pending state —
 * never invented people. Populate that file with approved material to publish.
 */
export default function Company() {
  useSeo({
    title: 'Company',
    description:
      'AVIKRAT is an AI inference infrastructure and systems research company exploring persistent-state architectures for more efficient long-context and long-running AI inference.',
    path: '/company',
  })

  return (
    <div className="flex w-full flex-col text-white" style={{ backgroundColor: COMPANY_SURFACE.base }}>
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
        surface={{ base: COMPANY_SURFACE.base, accent: COMPANY_SURFACE.accent }}
        titleClassName="text-3xl sm:text-5xl lg:text-[clamp(40px,4.6vw,60px)]"
      />
    </div>
  )
}
