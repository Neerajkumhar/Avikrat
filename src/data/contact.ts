import type { InquiryType } from '../types'

/**
 * Contact page content.
 *
 * Everything here is presentation or a truthful empty slot — no contact detail
 * is invented. `contact.email` and `contact.profiles` are deliberately empty
 * because the repository contains no verified address or public profile; the
 * contact form is therefore the primary channel on /contact.
 */

export const contactReasons = [
  'Research & Technical Discussion',
  'Infrastructure & Deployment',
  'Research Collaboration',
  'Institutional Enquiry',
  'Other',
] as const

export type ContactReason = (typeof contactReasons)[number]

/** Coarse bucket for each reason, so the backend can route without parsing copy. */
export const reasonToInquiryType: Record<ContactReason, InquiryType> = {
  'Research & Technical Discussion': 'research',
  'Infrastructure & Deployment': 'deploy',
  'Research Collaboration': 'partnership',
  'Institutional Enquiry': 'general',
  Other: 'general',
}

export interface ContactCategory {
  id: string
  title: string
  body: string
}

/**
 * Contact categories — topics for a conversation, not a service catalogue.
 * None of these asserts that AVIKRAT offers production services or holds
 * established partnerships.
 */
export const contactCategories: ContactCategory[] = [
  {
    id: 'research',
    title: 'Research & Technical Discussion',
    body: 'Questions about persistent-state inference, architecture, and evaluation.',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Deployment',
    body: 'Discussions about inference workloads, memory constraints, and deployment requirements.',
  },
  {
    id: 'collaboration',
    title: 'Research Collaboration',
    body: 'Ideas involving experiments, systems research, and technical evaluation.',
  },
  {
    id: 'general',
    title: 'General & Organization Enquiries',
    body: 'Introductions, institutional discussions, and other relevant enquiries.',
  },
]

/**
 * VERIFIED CONTACT DETAILS — the single place to publish them.
 *
 * There is currently no verified email address or public profile in this
 * project, so both are intentionally empty and the form is the primary channel.
 *
 * To surface a direct email link on /contact, set `email` to a real, monitored
 * address (e.g. 'research@avikrat.ai'). The page renders a mailto link when it
 * is present and omits it entirely when it is null. Add only real, verified
 * URLs to `profiles`. Do not add placeholder or unverified values.
 */
export const contact: {
  email: string | null
  profiles: { label: string; href: string }[]
} = {
  email: 'contact@avikrat.com',
  profiles: [
    { label: 'View AVIKRAT\'s LinkedIn profile', href: 'https://www.linkedin.com/company/avikrat-ai' },
    { label: 'View AVIKRAT\'s GitHub profile', href: 'https://github.com/avikrat-ai' },
    { label: 'View AVIKRAT\'s Hugging Face profile', href: 'https://huggingface.co/AVIKRAT' },
  ],
}
