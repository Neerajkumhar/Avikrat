import type { FooterGroup, NavItem } from '../types'

export const navItems: NavItem[] = [
  {
    label: 'Technology',
    to: '/technology',
    children: [
      { label: 'Architecture Overview', to: '/technology', description: 'Persistent-state inference architecture, under research' },
      { label: 'Hardware & Efficiency', to: '/technology', description: 'How persistent state may reduce memory and compute' },
      { label: 'Benchmarks', to: '/benchmarks', description: 'Evaluation framework - results pending validation' },
    ],
  },
  {
    label: 'Models',
    to: '/models',
    children: [
      { label: 'All Models', to: '/models', description: 'Models integrated so far and what is planned' },
      { label: 'Qwen3-1.7B × AVIKRAT', to: '/models/qwen3-1.7b', description: 'Research prototype - validation in progress' },
    ],
  },
  {
    label: 'Products',
    to: '/products',
    children: [
      { label: 'WhisperType (Win / Linux)', to: '/products#whispertype', description: 'Offline AI voice typing app powered by AVIKRAT' },
      { label: 'Bundled Model Pack', to: '/products#bundled-models', description: '6 local Whisper & Hinglish models included' },
    ],
  },
  {
    label: 'Benchmarks',
    to: '/benchmarks',
    children: [
      { label: 'Benchmark Suite', to: '/benchmarks#what-we-measure', description: 'Memory, cost and long-context evaluation framework' },
      { label: 'Context Scaling', to: '/benchmarks#comparison', description: 'How long-context performance will be measured' },
    ],
  },
  {
    label: 'Research',
    to: '/research',
    children: [
      { label: 'Research Topics', to: '/research#pillars', description: 'Research directions and open questions' },
      { label: 'Notes & Status', to: '/research#status', description: 'How ongoing research is documented, evaluated, and validated' },
    ],
  },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      { label: 'Enterprise Inference', to: '/solutions', description: 'Workload areas under investigation' },
      { label: 'Custom Deployments', to: '/customdeployments', description: 'Discuss research collaboration and deployment questions' },
      { label: 'Contact Engineering', to: '/contact', description: 'Schedule a deep-tech architecture discussion' },
    ],
  },
  {
    label: 'Company',
    to: '/company',
    children: [
      { label: 'About AVIKRAT', to: '/company', description: 'Our mission, team, and foundational principles' },
      { label: 'Interns', to: '/interns', description: 'Students interning with AVIKRAT as AI Model Developers' },
      { label: 'Resources & Press', to: '/resources', description: 'Guides, glossary and research notes' },
      { label: 'Contact Us', to: '/contact', description: 'Direct channel to our engineering and founders' },
    ],
  },
]

/**
 * The model is not live, so the CTA routes to the deployment page rather
 * than implying a working inference endpoint.
 */
export const primaryCta = {
  label: 'Explore the research',
  to: '/technology',
  status: 'pending' as const,
}

/**
 * Footer, grouped into four compact columns.
 *
 * Every destination is a real route and every label is one that already exists
 * in the navigation — no invented pages and no fabricated contact addresses.
 * The contact routes all resolve to the contact page rather than an unverified
 * email, which is a broken link waiting to ship.
 */
export const footerGroups: FooterGroup[] = [
  {
    title: 'Technology',
    links: [
      { label: 'Technology', to: '/technology' },
      { label: 'Models', to: '/models' },
      { label: 'Benchmarks', to: '/benchmarks' },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'Research topics', to: '/research' },
      { label: 'Resources', to: '/resources' },
    ],
  },
  {
    title: 'Applications',
    links: [
      { label: 'Products', to: '/products' },
      { label: 'Solutions', to: '/solutions' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Company', to: '/company' },
      { label: 'Interns', to: '/interns' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
    ],
  },
]
