/**
 * Custom Deployments page content.
 *
 * Everything here is either a structural option a visitor can choose or a
 * truthful empty slot. Nothing asserts a measured result, a supported
 * integration, a partnership, a turnaround time, or a performance gain — the
 * page is framed as an investigation and a proposed engagement framework, not a
 * catalogue of guaranteed outcomes.
 */

export interface DeployOption {
  id: string
  label: string
}

/* ── Configuration options ──────────────────────────────────────────────────
 * These four sets are shared by the configuration explorer and reused verbatim
 * as the select options in the enquiry form, so a configuration chosen in
 * section 04 pre-fills the form exactly.
 */

export const workloadTypes: DeployOption[] = [
  { id: 'long-context', label: 'Long-context inference' },
  { id: 'long-running', label: 'Long-running AI agents' },
  { id: 'multi-step', label: 'Repeated multi-step inference' },
  { id: 'other', label: 'Other specialized workload' },
]

export const deploymentEnvironments: DeployOption[] = [
  { id: 'cloud', label: 'Cloud' },
  { id: 'self-managed', label: 'Self-managed' },
  { id: 'on-premises', label: 'On-premises' },
  { id: 'undecided', label: 'Not decided yet' },
]

export const evaluationPriorities: DeployOption[] = [
  { id: 'memory', label: 'Memory footprint' },
  { id: 'cost', label: 'Inference cost' },
  { id: 'ttft', label: 'Time to first token' },
  { id: 'throughput', label: 'Throughput' },
  { id: 'quality', label: 'Output quality' },
  { id: 'multiple', label: 'Multiple metrics' },
]

export const developmentStages: DeployOption[] = [
  { id: 'research', label: 'Research and feasibility' },
  { id: 'poc', label: 'Proof of concept' },
  { id: 'existing', label: 'Existing implementation' },
  { id: 'preparing', label: 'Preparing for deployment' },
]

export interface DeploymentConfig {
  workloadType: string
  environment: string
  priority: string
  stage: string
}

export const EMPTY_DEPLOYMENT_CONFIG: DeploymentConfig = {
  workloadType: '',
  environment: '',
  priority: '',
  stage: '',
}

/** Resolve an option id to its human label, or '' when nothing is selected. */
export function optionLabel(options: DeployOption[], id: string): string {
  return options.find((option) => option.id === id)?.label ?? ''
}

/* ── Section 01 — the challenge ─────────────────────────────────────────── */

export interface ChallengePanel {
  code: string
  title: string
  body: string
  considerations: string[]
}

export const challengePanels: ChallengePanel[] = [
  {
    code: 'A',
    title: 'Long-context workloads',
    body: 'Context that accumulates across many turns or documents is expensive to hold and re-process. The question is how to carry that history forward without revisiting all of it every time.',
    considerations: [
      'How much historical context a step actually needs',
      'Whether a bounded representation can stand in for the full history',
      'Where context growth starts to dominate cost or memory',
    ],
  },
  {
    code: 'B',
    title: 'Long-running AI systems',
    body: 'Systems that operate continuously produce a succession of outputs, each depending on what came before. State has to persist between steps without every prior step being held in full.',
    considerations: [
      'How state is carried between consecutive steps',
      'What continuity the workload genuinely requires',
      'How a session is bounded, checkpointed, or reset',
    ],
  },
  {
    code: 'C',
    title: 'Infrastructure constraints',
    body: 'Memory, latency, and cost ceilings — on cloud, self-managed, or on-premises hardware — decide what is even feasible. The deployment has to fit the environment, not the other way around.',
    considerations: [
      'The hard limits of the target environment',
      'Whether the approach can stay hardware-neutral',
      'The trade-off between footprint and responsiveness',
    ],
  },
  {
    code: 'D',
    title: 'Evaluation requirements',
    body: 'A deployment is only as good as the evidence behind it. What gets measured, against which baseline, and under which conditions decides whether a result is meaningful or merely convenient.',
    considerations: [
      'Which metrics actually matter to the decision',
      'What the fair baseline for comparison is',
      'How results will be reproduced and audited',
    ],
  },
]

/* ── Section 02 — the engagement model ──────────────────────────────────── */

export interface EngagementStage {
  index: string
  title: string
  body: string
}

export const engagementStages: EngagementStage[] = [
  {
    index: '01',
    title: 'Workload discovery',
    body: 'Understand what the system does over time — the shape and duration of the work, and where context and state accumulate as it runs.',
  },
  {
    index: '02',
    title: 'Architecture assessment',
    body: 'Map the workload onto the inference architecture and identify where persistent state, a recent-context window, or a different decomposition would apply.',
  },
  {
    index: '03',
    title: 'Prototype and integration planning',
    body: 'Define what a prototype would cover, what it would need from the existing system, and how the two would be connected.',
  },
  {
    index: '04',
    title: 'Controlled evaluation',
    body: 'Measure the prototype against an agreed baseline on the metrics that matter to the decision, under stated conditions.',
  },
  {
    index: '05',
    title: 'Deployment decision',
    body: 'Decide, on the evidence, whether and how to proceed — including deciding not to. The framework is designed to make that call legible.',
  },
]

/* ── Section 03 — the architecture ──────────────────────────────────────── */

export interface ArchitectureComponent {
  code: string
  title: string
  body: string
}

export const architectureComponents: ArchitectureComponent[] = [
  {
    code: 'L1',
    title: 'Model layer',
    body: 'The open-weight base model the workload already uses. AVIKRAT does not train or replace the model weights.',
  },
  {
    code: 'L2',
    title: 'Inference architecture',
    body: 'The AVIKRAT runtime that mediates how context is processed and how state is carried between steps.',
  },
  {
    code: 'L3',
    title: 'State management',
    body: 'The persistent state carried forward across steps, combined with a bounded window of recent context.',
  },
  {
    code: 'L4',
    title: 'Execution environment',
    body: 'Where inference actually runs — cloud, self-managed, or on-premises hardware, held to the environment\u2019s limits.',
  },
  {
    code: 'L5',
    title: 'Evaluation layer',
    body: 'The measurement surface — the metrics and baselines that decide whether a deployment is worth keeping.',
  },
]

/* ── Section 05 — validation dimensions ─────────────────────────────────── */

export interface ValidationRow {
  dimension: string
  question: string
}

export const validationRows: ValidationRow[] = [
  {
    dimension: 'Memory footprint',
    question: 'How much does the deployment hold at once, and does it stay bounded as context grows?',
  },
  {
    dimension: 'Time to first token',
    question: 'How quickly does the system begin responding on a realistic request?',
  },
  {
    dimension: 'Throughput',
    question: 'How many requests or tokens can the environment sustain under load?',
  },
  {
    dimension: 'Inference cost',
    question: 'What does the workload cost to run at the scale it is expected to reach?',
  },
  {
    dimension: 'Context scaling',
    question: 'How does behavior hold up as the context a request depends on grows?',
  },
  {
    dimension: 'Output quality',
    question: 'Does the deployment preserve the quality the application requires?',
  },
]

/* ── FAQ ────────────────────────────────────────────────────────────────── */

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    id: 'model-provider',
    question: 'Is AVIKRAT a model provider?',
    answer:
      'No. AVIKRAT does not train or publish foundation models. It is an inference architecture applied to open-weight base models. The model layer stays the model you choose.',
  },
  {
    id: 'own-model',
    question: 'Can I bring my own model?',
    answer:
      'The research direction is built around open-weight models. Whether a specific model is a fit depends on its architecture and the workload, and is something to establish during assessment rather than assume in advance.',
  },
  {
    id: 'our-infrastructure',
    question: 'Can AVIKRAT deploy on our infrastructure?',
    answer:
      'Deployment environment is one of the constraints the engagement is designed around — cloud, self-managed, and on-premises are all inputs to the discussion. Feasibility depends on the workload and the environment, and is assessed rather than promised.',
  },
  {
    id: 'guarantees',
    question: 'Are performance improvements guaranteed?',
    answer:
      'No. No measured results are presented as established here. Performance depends on the model, workload, implementation, hardware, and evaluation method. Any gain would have to be demonstrated on your workload against an agreed baseline.',
  },
  {
    id: 'begin',
    question: 'How do we begin?',
    answer:
      'With the workload. Configuring the constraints above and submitting an enquiry gives a starting point — the shape of the work, the environment, and the evidence you need — which is enough to open a technical discussion.',
  },
]
