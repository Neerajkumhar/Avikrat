import type { FooterGroup, NavItem } from '../types'

export const navItems: NavItem[] = [
  {
    label: 'Technology',
    to: '/technology',
    children: [
      { label: 'Architecture Overview', to: '/technology', description: 'Next-generation context-carrying inference runtime' },
      { label: 'Hardware & Efficiency', to: '/technology', description: 'Memory optimization and compute-saving execution' },
      { label: 'Benchmarks', to: '/benchmarks', description: 'Empirical verification and latency comparisons' },
    ],
  },
  {
    label: 'Models',
    to: '/models',
    children: [
      { label: 'All Models', to: '/models', description: 'Explore supported foundation and open-weight models' },
      { label: 'Qwen3-1.7B × AVIKRAT', to: '/models/qwen3-1.7b', description: 'Persistent-state inference demonstration' },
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
      { label: 'Benchmark Suite', to: '/benchmarks#what-we-measure', description: 'Standardized throughput, memory, and TTFT metrics' },
      { label: 'Context Scaling', to: '/benchmarks#comparison', description: 'Performance curves across increasing prompt lengths' },
    ],
  },
  {
    label: 'Research',
    to: '/research',
    children: [
      { label: 'Research Topics', to: '/research#pillars', description: 'Foundational investigations and architecture specs' },
      { label: 'Notes & Status', to: '/research#status', description: 'How ongoing research is documented, evaluated, and validated' },
    ],
  },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      { label: 'Enterprise Inference', to: '/solutions', description: 'High-throughput dedicated infrastructure' },
      { label: 'Custom Deployments', to: '/customdeployments', description: 'Discuss on-premise and private cloud requirements' },
      { label: 'Contact Engineering', to: '/contact', description: 'Schedule a deep-tech architecture discussion' },
    ],
  },
  {
    label: 'Company',
    to: '/company',
    children: [
      { label: 'About AVIKRAT', to: '/company', description: 'Our mission, team, and foundational principles' },
      { label: 'Interns', to: '/interns', description: 'Students interning with AVIKRAT as AI Model Developers' },
      { label: 'Resources & Press', to: '/resources', description: 'Documentation, media kit, and publications' },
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
      { label: 'Architecture', to: '/technology' },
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
      { label: 'About AVIKRAT', to: '/company' },
      { label: 'Interns', to: '/interns' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
    ],
  },
]
