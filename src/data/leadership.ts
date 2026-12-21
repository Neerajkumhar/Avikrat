import type { DataStatus } from '../types'

/**
 * Leadership — the single source of truth for founder / co-founder content.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 *  NOTHING HERE MAY BE INVENTED.
 *
 *  Names, roles, portraits, and LinkedIn URLs below are the values supplied and
 *  approved by the AVIKRAT team. Verified biographies have NOT yet been provided,
 *  so `bio` and `focus` remain `null` and the UI simply omits them rather than
 *  inventing professional history. To publish a biography, add factual, approved
 *  text only. Any person for whom no approved name and portrait exist must stay
 *  `status: 'pending'` and render the designed "pending publication" state — never
 *  a fabricated name, portrait, biography, or social link.
 *
 *  To publish a person, fill these fields with VERIFIED, APPROVED values only:
 *
 *    name      Real full name, as the person publishes it.
 *    role      Verified official title, e.g. 'Founder & Chief Executive'.
 *              The slot label ('Founder' / 'Co-founder') describes the
 *              structure and is already set; refine it to the exact title.
 *    photo     Path to an APPROVED portrait in /public/img (e.g.
 *              '/img/leadership/<name>.jpg'). Do not use stock or AI-generated
 *              images. See `photoAlt` for the required alt text.
 *    photoAlt  Descriptive alt text for the portrait, e.g.
 *              'Portrait of Asha Rao, Founder of AVIKRAT'.
 *    bio       Short, factual professional biography. No invented achievements.
 *    focus     The person's verified responsibility at AVIKRAT.
 *    linkedin  Verified LinkedIn profile URL. Leave null if none is confirmed —
 *              the UI hides the link rather than shipping one that goes nowhere.
 *    website   Verified personal / professional website, if any.
 *    socials   Additional verified public profiles. Each entry needs a real
 *              URL and an accessible `label` ("View <name>'s <platform> profile").
 *
 *  A profile is treated as published only when `status === 'available'` AND a
 *  `name` AND a `photo` are present. Until then, keep `status: 'pending'`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface LeaderSocialLink {
  /** Public platform name, e.g. 'X', 'GitHub', 'Google Scholar'. */
  platform: string
  /** Accessible link label, e.g. "View Asha Rao's GitHub profile". */
  label: string
  href: string
}

export interface LeaderProfile {
  id: string
  /** Position in the leadership grid (founder first, then co-founder). */
  order: number
  /** Structural slot label: 'Founder' or 'Co-founder'. */
  role: string
  name: string | null
  photo: string | null
  photoAlt: string | null
  bio: string | null
  /** Verified responsibility at AVIKRAT. */
  focus: string | null
  /** Verified professional background (education, prior work). TODO: populate from founders. */
  background: string | null
  linkedin: string | null
  website: string | null
  socials: LeaderSocialLink[]
  status: DataStatus
}

export const leadership: LeaderProfile[] = [
  {
    id: 'founder',
    order: 1,
    role: 'Founder & CTO',
    name: 'Vipin Sou',
    photo: '/img/founder.webp',
    photoAlt: 'Portrait of Vipin Sou, Founder & CTO of AVIKRAT',
    bio: 'Vipin leads inference architecture research at AVIKRAT, focusing on persistent-state systems and memory-efficient decoding for long-context AI workloads.',
    focus: 'Inference architecture, persistent-state systems, long-context decoding',
    background: 'B.Tech in Computer Science, robotics engineer. AVIKRAT is iStart-incubated and based in Jodhpur, India.', // TODO: Add verified prior work history for Vipin Sou
    linkedin: 'https://www.linkedin.com/in/vipin-sou-74b203310/',
    website: null,
    socials: [],
    status: 'available',
  },
  {
    id: 'co-founder',
    order: 2,
    role: 'Co-Founder & CEO',
    name: 'Neeraj Kumhar',
    photo: '/img/co-founder.webp',
    photoAlt: 'Portrait of Neeraj Kumhar, Co-Founder & CEO of AVIKRAT',
    bio: 'Neeraj leads company and engineering at AVIKRAT, overseeing product strategy, deployment infrastructure, and research collaboration.',
    focus: 'Engineering leadership, deployment infrastructure, research collaboration',
    background: 'B.Tech in Computer Science, robotics engineer and full-stack developer. AVIKRAT is iStart-incubated and based in Jodhpur, India.', // TODO: Add verified prior work history for Neeraj Kumhar
    linkedin: 'https://in.linkedin.com/in/neeraj-kumhar',
    website: null,
    socials: [],
    status: 'available',
  },
]

/** Shown only while at least one profile is still awaiting verified material. */
export const leadershipNote =
  'Additional leadership profiles are being prepared for publication. Verified names, ' +
  'portraits, biographies, and profiles will appear here once approved.'

/** A profile is publishable only when it is verified AND has a name and a photo. */
export function isPublished(profile: LeaderProfile): boolean {
  return profile.status === 'available' && !!profile.name && !!profile.photo
}
