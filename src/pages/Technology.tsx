import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { TechnologyHero } from '../components/technology/TechnologyHero'
import { CoreIdeaSection } from '../components/technology/CoreIdeaSection'
import { ArchitectureSection } from '../components/technology/ArchitectureSection'
import { ChangesSection } from '../components/technology/ChangesSection'
import { ValidationSection } from '../components/technology/ValidationSection'
import { DemonstrationSection } from '../components/technology/DemonstrationSection'
import { TechCtaSection } from '../components/technology/TechCtaSection'

/**
 * The Technology page — one continuous argument, from the thesis to the
 * evidence bench:
 *
 * thesis → core idea → architecture → what changes → evidence → demonstration →
 * next steps. Every section carries the "midnight laboratory" vocabulary: hair-
 * line grids, mono readouts, Isometra display type, and a single blue→violet
 * gradient reserved for the ideas that must glow.
 */
export default function Technology() {
  useSeo({
    title: `Technology — ${brand.name}`,
    description:
      'AVIKRAT is researching an inference architecture that separates historical information from the active local context used during decoding.',
    path: '/technology',
  })

  return (
    <div className="flex w-full flex-col bg-[#050711] text-white">
      <TechnologyHero />
      <CoreIdeaSection />
      <ArchitectureSection />
      <ChangesSection />
      <ValidationSection />
      <DemonstrationSection />
      <TechCtaSection />
    </div>
  )
}