import type { DataStatus } from '../types'

export const company = {
  headline: "Built in India. Designed for the world's AI infrastructure.",
  location: 'India',
  mission:
    'To make long-context AI practical by changing how inference carries context, so that sustained workloads do not demand proportionally growing infrastructure.',
  vision:
    'Inference infrastructure that holds long-running context without holding long-running cost or memory. Systems that stay efficient as they stay useful.',
  philosophy: [
    {
      id: 'systems-first',
      title: 'Systems before models',
      body: 'Efficiency gains that matter at scale live in the inference layer, not only in the weights. We work on the layer that runs.',
    },
    {
      id: 'measure-dont-assert',
      title: 'Measure, do not assert',
      body: 'We publish what we can verify. Claims without measurements behind them do not go on this site.',
    },
    {
      id: 'boring-reliability',
      title: 'Boring reliability',
      body: 'Infrastructure earns trust by behaving predictably under long-running load, not by being novel.',
    },
    {
      id: 'research-integrity',
      title: 'Research integrity',
      body: 'Work at a research stage is labelled as such. Proofs of concept are not presented as products.',
    },
  ],
  story: [
    'AVIKRAT is an India-based deep-tech company researching how AI systems carry context.',
    'The observation that shaped the work: extending context naively extends the work required to use it. Every additional token of history adds to what must be processed on every subsequent step.',
    'That cost is what makes long-running AI systems expensive to operate — and it is a systems problem rather than a modelling one.',
    'AVIKRAT is researching an inference architecture that separates what must be carried from what must be recomputed, so that accumulated context does not translate directly into growing infrastructure.',
    'The first deployment will demonstrate that architecture on Qwen3-1.7B, an existing open-weight model. The model is not the contribution; the inference architecture is.',
  ],
  /**
   * Team details are not published. Roles describe the structure without
   * inventing people, titles, or backgrounds.
   */
  team: {
    status: 'pending' as DataStatus,
    note: 'Team details have not been published. Roles below describe the structure AVIKRAT is building toward.',
    roles: [
      {
        id: 'research',
        title: 'Research',
        description: 'Inference architecture and long-context research.',
      },
      {
        id: 'systems',
        title: 'Systems Engineering',
        description: 'Serving stack, state management, runtime performance.',
      },
      {
        id: 'infrastructure',
        title: 'Infrastructure',
        description: 'Deployment, observability, operational reliability.',
      },
    ],
  },
} as const
