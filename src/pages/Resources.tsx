import { useSeo } from '../hooks/useSeo'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'
import { RESOURCES_SURFACE } from '../components/resources/resourcesSurface'
import { ResourcesHero } from '../components/resources/ResourcesHero'
import { ResourceExplorerSection } from '../components/resources/ResourceExplorerSection'
import { FeaturedResourceSection } from '../components/resources/FeaturedResourceSection'
import { ResourceCategoriesSection } from '../components/resources/ResourceCategoriesSection'
import { DocumentationStatusSection } from '../components/resources/DocumentationStatusSection'
import { ResearchStatusPanelSection } from '../components/resources/ResearchStatusPanelSection'
import { ReadingPathSection } from '../components/resources/ReadingPathSection'

/**
 * Resources — the index of AVIKRAT's technical material.
 *
 * A navigational hub rather than a document store: every entry routes to the
 * page where a subject is actually explained. The page opens with an index and
 * search, highlights the architecture's central idea, maps the six resource
 * areas, states honestly that no documentation or downloads are published yet,
 * reports current research status, and offers a reading order. Nothing here
 * fabricates a paper, a file, a date, or a benchmark value.
 */
export default function Resources() {
  useSeo({
    title: 'Resources',
    description:
      "AVIKRAT's technical resource index: search and browse the architecture, research, benchmarks, model demonstrations, solutions, and company material — every entry linking to the page where it is explained.",
    path: '/resources',
  })

  return (
    <div
      className="flex w-full flex-col text-white"
      style={{ backgroundColor: RESOURCES_SURFACE.base }}
    >
      <ResourcesHero />
      <ResourceExplorerSection />
      <FeaturedResourceSection />
      <ResourceCategoriesSection />
      <DocumentationStatusSection />
      <ResearchStatusPanelSection />
      <ReadingPathSection />
      <TechCtaBrand
        eyebrowTitle="Next step"
        title={
          <>
            Read the architecture.
            <br />
            Question the results.
          </>
        }
        lede="Start with how the inference architecture works, or reach the team directly to evaluate it, collaborate, or ask a question."
        primary={{ to: '/technology', label: 'Explore Technology' }}
        secondary={{ to: '/contact', label: 'Contact AVIKRAT' }}
        surface={{ base: RESOURCES_SURFACE.base, accent: RESOURCES_SURFACE.accent }}
        titleClassName="text-3xl sm:text-5xl lg:text-[clamp(40px,4.6vw,60px)]"
      />
    </div>
  )
}
