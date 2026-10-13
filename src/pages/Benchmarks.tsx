import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'
import { BenchmarksHero } from '../components/benchmarks/BenchmarksHero'
import { WhatWeMeasureSection } from '../components/benchmarks/WhatWeMeasureSection'
import { ComparisonSection } from '../components/benchmarks/ComparisonSection'
import { MethodologySection } from '../components/benchmarks/MethodologySection'
import { StatusSection } from '../components/benchmarks/StatusSection'
import { BenchDemoSection } from '../components/benchmarks/BenchDemoSection'

/**
 * The Benchmarks page — the same evaluation framework told once, from the
 * promise to the ledger:
 *
 * hero → what we measure → comparison → methodology → research status →
 * demonstration → next steps. Same "midnight laboratory" vocabulary as the
 * Technology page (hairline grids, mono readouts, Isometra display type,
 * blue→violet gradients kept for what must glow) on the Benchmarks ground.
 * No fabricated performance claims: every unmeasured cell reads `Pending
 * validation` and is driven by the data layer.
 */
export default function Benchmarks() {
  useSeo({
    title: `Benchmarks — ${brand.name}`,
    description:
      'AVIKRAT evaluates persistent-state inference against conventional inference on the same underlying model, with a transparent six-dimension evaluation framework. Results are published as measurements become available.',
    path: '/benchmarks',
  })

  return (
    <div
      className="flex w-full flex-col text-white"
      style={{ backgroundColor: '#070914' }}
    >
      <BenchmarksHero />
      <WhatWeMeasureSection />
      <ComparisonSection />
      <MethodologySection />
      <StatusSection />
      <BenchDemoSection />
      <TechCtaBrand
        eyebrowTitle="06 — Next steps"
        title={
          <>
            Efficiency must
            <br />
            be measured.
          </>
        }
        lede="Explore the architecture, understand the evaluation framework, and follow AVIKRAT's progress toward more efficient inference."
        primary={{ to: '/technology', label: 'Explore the Technology' }}
        secondary={{ to: '/research', label: 'Explore the Research' }}
        surface={{ base: '#070914', accent: '#398BFF' }}
        titleClassName="text-[clamp(1.6rem,6vw,2rem)]! sm:text-5xl! lg:text-[clamp(46px,5.5vw,62px)]!"
      />
    </div>
  )
}