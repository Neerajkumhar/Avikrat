import { useSeo } from '../hooks/useSeo'
import { CONTACT_SURFACE } from '../components/contact/contactSurface'
import { ContactHero } from '../components/contact/ContactHero'
import { ContactMainSection } from '../components/contact/ContactMainSection'
import { BeforeYouReachOutSection } from '../components/contact/BeforeYouReachOutSection'
import { ExploreBeforeSection } from '../components/contact/ExploreBeforeSection'
import { ContactClosingSection } from '../components/contact/ContactClosingSection'

/**
 * Contact — the way in.
 *
 * A hero that names the conversation, a two-column body pairing the context a
 * visitor needs with a real form, guidance on what makes a useful message, and
 * routes to the pages that already answer most questions.
 *
 * BACKEND NOTE: the form submits through `src/services/submitInquiry.ts`, which
 * POSTs JSON to `VITE_CONTACT_ENDPOINT` (default `/api/contact`). No such
 * endpoint exists in this repository yet — that is the required integration.
 * Until it is implemented the form reports a recoverable error and keeps the
 * visitor's input; it never fakes a successful send.
 */
export default function Contact() {
  useSeo({
    title: 'Contact',
    description:
      "Start a conversation with AVIKRAT about persistent-state inference, long-context and long-running AI workloads, infrastructure requirements, or research collaboration.",
    path: '/contact',
  })

  return (
    <div
      className="flex w-full flex-col text-white"
      style={{ backgroundColor: CONTACT_SURFACE.base }}
    >
      <ContactHero />
      <ContactMainSection />
      <BeforeYouReachOutSection />
      <ExploreBeforeSection />
      <ContactClosingSection />
    </div>
  )
}
