import { useSeo } from '../hooks/useSeo'
import { ContactHero } from '../components/contact/ContactHero'
import { ContactMainSection } from '../components/contact/ContactMainSection'
import { BeforeYouReachOutSection } from '../components/contact/BeforeYouReachOutSection'
import { ExploreBeforeSection } from '../components/contact/ExploreBeforeSection'
import { ContactClosingSection } from '../components/contact/ContactClosingSection'

export default function Contact() {
  useSeo({
    title: 'Contact',
    description:
      "Start a conversation with AVIKRAT about persistent-state inference, long-context and long-running AI workloads, infrastructure requirements, or research collaboration.",
    path: '/contact',
  })

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
      <ContactHero />
      <ContactMainSection />
      <BeforeYouReachOutSection />
      <ExploreBeforeSection />
      <ContactClosingSection />
    </div>
  )
}
