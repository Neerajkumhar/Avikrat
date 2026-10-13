import type { DataStatus, ResearchTopic } from '../types'

export const researchTopics: ResearchTopic[] = [
  {
    id: 'long-context-inference',
    title: 'Long-context inference',
    description:
      'Inference strategies for maintaining useful signal as accumulated context grows well beyond a single forward pass.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'persistent-hidden-state',
    title: 'Persistent hidden state',
    description:
      'Carrying representation across decoding steps so earlier context does not need to be re-processed on every token.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'state-compression',
    title: 'Context and state compression',
    description:
      'Compressing accumulated history into a bounded persistent state rather than letting it grow without limit.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'efficient-decoding',
    title: 'Efficient decoding',
    description:
      'Reducing per-token work so long-running sessions stay tractable as state accumulates.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'memory-efficient-ai',
    title: 'Memory-efficient AI',
    description:
      'Treating memory as a first-class design constraint of inference rather than an afterthought.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'inference-systems',
    title: 'Inference systems',
    description:
      'The systems layer beneath the model — how state is stored, carried, and accessed during generation.',
    status: 'research',
    phase: 'Active research',
  },
]

/**
 * Proof of concept. Must never be presented as production technology.
 */
export const hiddenStateSimulator: {
  id: string
  title: string
  description: string
  status: DataStatus
  phase: string
  disclaimer: string
} = {
  id: 'hidden-state-simulator',
  title: 'Hidden State Simulator',
  description:
    'A research prototype that simulates the behaviour of a persistent hidden state across a decoding session, used to study what compression of accumulated context costs in output quality. It exists to make the underlying research question measurable, not to ship a production capability.',
  status: 'research',
  phase: 'Proof of concept',
  disclaimer:
    'Research stage. Not a production capability, and not available for deployment.',
}
