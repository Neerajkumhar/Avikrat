import type { DataStatus } from '../types'

export interface ResourceEntry {
  id: string
  title: string
  kind: 'paper' | 'note' | 'documentation' | 'link'
  description: string
  status: DataStatus
}

export const resources: ResourceEntry[] = [
  {
    id: 'architecture-overview',
    title: 'Inference architecture overview',
    kind: 'documentation',
    description:
      'A walkthrough of the AVIKRAT inference architecture and the separation of persistent state from the recent window.',
    status: 'pending',
  },
  {
    id: 'long-context-notes',
    title: 'Long-context inference notes',
    kind: 'note',
    description:
      'Working notes on the memory and compute behaviour of long-running inference sessions.',
    status: 'pending',
  },
  {
    id: 'hidden-state-simulator',
    title: 'Hidden State Simulator',
    kind: 'paper',
    description:
      'The research prototype used to study what persistent state compression costs in output quality. Proof of concept.',
    status: 'research',
  },
  {
    id: 'benchmark-methodology',
    title: 'Benchmark methodology',
    kind: 'documentation',
    description:
      'How AVIKRAT benchmarks are constructed and validated. Published alongside the first results.',
    status: 'pending',
  },
]

/**
 * The navigational resource library for the /resources hub.
 *
 * This is a *map of the site*, not a catalogue of downloadable files. Every
 * `href` points at a real, live route (with a real in-page anchor), and
 * `downloadable` is false for every entry because no documents, papers,
 * reports, media kits, or downloads are published in this repository. The
 * library therefore routes a visitor to the place where a subject is actually
 * explained rather than offering a file that does not exist.
 *
 * Do not add an entry whose `href` is not a resolvable route, and do not flip
 * `downloadable` to true until a real file exists in the project.
 */
export type ResourceCategory =
  | 'technology'
  | 'research'
  | 'benchmarks'
  | 'models'
  | 'solutions'
  | 'company'

export type ResourceType =
  | 'overview'
  | 'documentation'
  | 'research'
  | 'benchmark'
  | 'model'
  | 'demonstration'
  | 'reference'

export interface ResourceItem {
  id: string
  title: string
  description: string
  category: ResourceCategory
  type: ResourceType
  /** A real route in `src/routes/index.tsx`, optionally with a real anchor. */
  href: string
  /** Free-text search terms beyond the title and description. */
  keywords: string[]
  /** Highlighted in the featured block. At most one per page. */
  featured?: boolean
  /** False everywhere today: nothing here is a file you can download. */
  downloadable: boolean
}

export interface ResourceCategoryMeta {
  id: ResourceCategory
  label: string
  index: string
  description: string
  href: string
}

export const resourceCategoryLabels: Record<ResourceCategory, string> = {
  technology: 'Technology',
  research: 'Research',
  benchmarks: 'Benchmarks',
  models: 'Models',
  solutions: 'Solutions',
  company: 'Company',
}

export const resourceTypeLabels: Record<ResourceType, string> = {
  overview: 'Overview',
  documentation: 'Documentation',
  research: 'Research note',
  benchmark: 'Benchmark',
  model: 'Model',
  demonstration: 'Demonstration',
  reference: 'Reference',
}

export const resourceCategories: ResourceCategoryMeta[] = [
  {
    id: 'technology',
    label: 'Technology & Architecture',
    index: '01',
    description:
      'How the persistent-state inference architecture is structured, and what changes relative to a conventional context window.',
    href: '/technology',
  },
  {
    id: 'research',
    label: 'Research',
    index: '02',
    description:
      'The questions under investigation, the experimental process, and how research status is documented and evaluated.',
    href: '/research',
  },
  {
    id: 'benchmarks',
    label: 'Benchmarks & Evaluation',
    index: '03',
    description:
      'What AVIKRAT measures, how the methodology is constructed, and the context-scaling comparisons it intends to publish.',
    href: '/benchmarks',
  },
  {
    id: 'models',
    label: 'Models & Demonstrations',
    index: '04',
    description:
      'The Qwen3-1.7B persistent-state demonstration and the open-weight base it is applied to.',
    href: '/models',
  },
  {
    id: 'solutions',
    label: 'Solutions & Applications',
    index: '05',
    description:
      'Workload areas where efficient inference may matter, and the framework any claim would have to survive.',
    href: '/solutions',
  },
  {
    id: 'company',
    label: 'Company & Team',
    index: '06',
    description:
      'The people building AVIKRAT, the principles that govern the work, and how to reach the team.',
    href: '/company',
  },
]

export const resourceLibrary: ResourceItem[] = [
  // Technology & Architecture
  {
    id: 'architecture-overview',
    title: 'Architecture overview',
    description:
      'An introduction to the AVIKRAT inference architecture and the separation of persistent state from the recent-context window.',
    category: 'technology',
    type: 'overview',
    href: '/technology#architecture',
    keywords: ['architecture', 'persistent state', 'recent window', 'runtime', 'overview'],
    downloadable: false,
  },
  {
    id: 'core-idea',
    title: 'The core idea',
    description:
      'Processing historical context once, then carrying it forward as a compact persistent state rather than re-reading it every token.',
    category: 'technology',
    type: 'documentation',
    href: '/technology#core-idea',
    keywords: ['process once', 'state', 'compression', 'core idea', 'concept'],
    downloadable: false,
  },
  {
    id: 'what-changes',
    title: 'What changes',
    description:
      'The differences a persistent-state design introduces for memory, compute, and the shape of a long-running session.',
    category: 'technology',
    type: 'documentation',
    href: '/technology#what-changes',
    keywords: ['memory', 'compute', 'long-running', 'efficiency', 'changes'],
    downloadable: false,
  },
  {
    id: 'validation-evidence',
    title: 'Validation & evidence',
    description:
      'How the architecture is meant to be validated, and why no performance figure is published before it is measured.',
    category: 'technology',
    type: 'documentation',
    href: '/technology#evidence',
    keywords: ['validation', 'evidence', 'measurement', 'proof', 'honesty'],
    downloadable: false,
  },
  // Research
  {
    id: 'central-question',
    title: 'The central question',
    description:
      'The research question AVIKRAT is organised around, stated plainly before any answer is offered.',
    category: 'research',
    type: 'research',
    href: '/research#central-question',
    keywords: ['question', 'thesis', 'context', 'research'],
    downloadable: false,
  },
  {
    id: 'research-topics',
    title: 'Research topics',
    description:
      'The foundational investigations: long-context inference, persistent hidden state, state compression, and efficient decoding.',
    category: 'research',
    type: 'research',
    href: '/research#pillars',
    keywords: ['topics', 'pillars', 'hidden state', 'decoding', 'compression'],
    downloadable: false,
  },
  {
    id: 'experimental-process',
    title: 'Experimental process',
    description:
      'How candidate approaches are framed, instrumented, and compared during research.',
    category: 'research',
    type: 'research',
    href: '/research#process',
    keywords: ['process', 'experiment', 'method', 'compare'],
    downloadable: false,
  },
  {
    id: 'research-evaluation',
    title: 'Research evaluation',
    description:
      'The dimensions each research claim must survive before it is treated as a result.',
    category: 'research',
    type: 'research',
    href: '/research#evaluation',
    keywords: ['evaluation', 'criteria', 'quality', 'result'],
    downloadable: false,
  },
  {
    id: 'hidden-state-simulator',
    title: 'Hidden State Simulator',
    description:
      'A research prototype that simulates a persistent hidden state across a decoding session to study what compression costs in output quality.',
    category: 'research',
    type: 'demonstration',
    href: '/research#demonstration',
    keywords: ['simulator', 'prototype', 'hidden state', 'proof of concept'],
    downloadable: false,
  },
  {
    id: 'research-status',
    title: 'Research status',
    description:
      'How ongoing research is documented, evaluated, and validated, and what is pending.',
    category: 'research',
    type: 'reference',
    href: '/research#status',
    keywords: ['status', 'pending', 'evidence', 'progress'],
    downloadable: false,
  },
  // Benchmarks & Evaluation
  {
    id: 'what-we-measure',
    title: 'What we measure',
    description:
      'The standardized metrics AVIKRAT intends to report — throughput, memory, time-to-first-token, and context scaling.',
    category: 'benchmarks',
    type: 'benchmark',
    href: '/benchmarks#what-we-measure',
    keywords: ['metrics', 'throughput', 'ttft', 'memory', 'measure'],
    downloadable: false,
  },
  {
    id: 'benchmark-methodology-detail',
    title: 'Benchmark methodology',
    description:
      'How the benchmark suite is constructed, controlled, and validated so results are reproducible.',
    category: 'benchmarks',
    type: 'documentation',
    href: '/benchmarks#methodology',
    keywords: ['methodology', 'reproducible', 'suite', 'control'],
    downloadable: false,
  },
  {
    id: 'context-scaling',
    title: 'Context scaling',
    description:
      'The performance curves across increasing prompt lengths that the comparison will report once measured.',
    category: 'benchmarks',
    type: 'benchmark',
    href: '/benchmarks#comparison',
    keywords: ['context scaling', 'curves', 'prompt length', 'comparison'],
    downloadable: false,
  },
  {
    id: 'benchmark-status',
    title: 'Benchmark status',
    description:
      'The current state of the suite: which measurements are pending and why nothing is reported pre-verification.',
    category: 'benchmarks',
    type: 'reference',
    href: '/benchmarks#research-status',
    keywords: ['status', 'pending', 'validation', 'results'],
    downloadable: false,
  },
  // Models & Demonstrations
  {
    id: 'model-overview',
    title: 'Model overview',
    description:
      'The open-weight foundation models AVIKRAT applies its inference architecture to.',
    category: 'models',
    type: 'model',
    href: '/models',
    keywords: ['models', 'open-weight', 'foundation', 'overview'],
    downloadable: false,
  },
  {
    id: 'qwen3-demonstration',
    title: 'Qwen3-1.7B × AVIKRAT',
    description:
      'The first demonstration deployment, applying the persistent-state architecture to the open-weight Qwen3-1.7B base model.',
    category: 'models',
    type: 'demonstration',
    href: '/models/qwen3-1.7b',
    keywords: ['qwen3', '1.7b', 'demonstration', 'deployment', 'open-weight'],
    featured: true,
    downloadable: false,
  },
  {
    id: 'qwen-inference-path',
    title: 'The inference path',
    description:
      'How a request moves through the persistent-state inference path in the Qwen3-1.7B demonstration.',
    category: 'models',
    type: 'model',
    href: '/models/qwen3-1.7b#inference-path',
    keywords: ['inference path', 'request', 'pipeline', 'qwen3'],
    downloadable: false,
  },
  {
    id: 'qwen-evaluation',
    title: 'Demonstration evaluation',
    description:
      'The framework the Qwen3-1.7B demonstration will be evaluated against.',
    category: 'models',
    type: 'model',
    href: '/models/qwen3-1.7b#evaluation',
    keywords: ['evaluation', 'framework', 'qwen3', 'demonstration'],
    downloadable: false,
  },
  // Solutions & Applications
  {
    id: 'workload-areas',
    title: 'Workload areas',
    description:
      'Long-running agents, long-context applications, memory-constrained inference, and continuous AI systems — areas of investigation.',
    category: 'solutions',
    type: 'overview',
    href: '/solutions#application-areas',
    keywords: ['workloads', 'agents', 'long-context', 'applications'],
    downloadable: false,
  },
  {
    id: 'solutions-evaluation',
    title: 'Evaluation framework',
    description:
      'The dimensions any efficiency claim would have to survive before it is presented as a solution.',
    category: 'solutions',
    type: 'documentation',
    href: '/solutions#evaluation',
    keywords: ['evaluation', 'framework', 'claims', 'solutions'],
    downloadable: false,
  },
  {
    id: 'starting-point',
    title: 'The starting point',
    description:
      'Why the Qwen3-1.7B demonstration is the starting point for evaluating the architecture in practice.',
    category: 'solutions',
    type: 'documentation',
    href: '/solutions#starting-point',
    keywords: ['starting point', 'qwen3', 'pilot', 'deployment'],
    downloadable: false,
  },
  // Company & Team
  {
    id: 'about-company',
    title: 'About AVIKRAT',
    description:
      'The mission, the research thesis, and the principles that govern how the work is done.',
    category: 'company',
    type: 'reference',
    href: '/company',
    keywords: ['about', 'mission', 'principles', 'company'],
    downloadable: false,
  },
  {
    id: 'leadership',
    title: 'Leadership',
    description:
      'The people leading the research, engineering, and development of AVIKRAT.',
    category: 'company',
    type: 'reference',
    href: '/company#founders',
    keywords: ['team', 'founders', 'leadership', 'people'],
    downloadable: false,
  },
  {
    id: 'contact-team',
    title: 'Contact AVIKRAT',
    description:
      'Reach the engineering and founding team directly for evaluation, research, or collaboration.',
    category: 'company',
    type: 'reference',
    href: '/contact',
    keywords: ['contact', 'reach', 'collaboration', 'email'],
    downloadable: false,
  },
]
