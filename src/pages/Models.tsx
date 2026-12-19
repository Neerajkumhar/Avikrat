import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'
import { ModelsHero } from '../components/models/ModelsHero'
import { ModelVsInferenceSection } from '../components/models/ModelVsInferenceSection'
import { InitialDemoSection } from '../components/models/InitialDemoSection'
import { WhatCanBeEvaluatedSection } from '../components/models/WhatCanBeEvaluatedSection'
import { CompatibilitySection } from '../components/models/CompatibilitySection'
import { ResearchStatusSection } from '../components/models/ResearchStatusSection'

export default function Models() {
  useSeo({
    title: `Models — ${brand.name}`,
    description:
      'AVIKRAT works with existing language models while researching the inference architecture: how historical context is processed into a compact persistent representation and used alongside recent context during decoding.',
    path: '/models',
  })

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
      <ModelsHero />
      <ModelVsInferenceSection />
      <InitialDemoSection />
      <WhatCanBeEvaluatedSection />
      <CompatibilitySection />
      <ResearchStatusSection />
      <TechCtaBrand
        eyebrowTitle="Next steps"
        title="Rethink what happens between tokens."
        lede="Explore AVIKRAT's inference architecture and follow the work toward more efficient long-running AI systems."
        primary={{ to: '/technology', label: 'Explore Technology' }}
        secondary={{ to: '/benchmarks', label: 'See Benchmark Methodology' }}
        titleClassName="text-[clamp(1.25rem,5.4vw,1.5rem)] sm:text-4xl lg:text-[clamp(42px,4vw,52px)]"
      />
    </div>
  )
}
