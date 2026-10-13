import type { Benchmark } from '../types'

/**
 * All values are null and all statuses are 'pending'. Populate a row only
 * when verified measurements exist for both baseline and AVIKRAT.
 */
export const benchmarks: Benchmark[] = [
  {
    id: 'memory',
    metric: 'Memory',
    description:
      'Peak memory footprint required to sustain a long-running inference session.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'memory',
  },
  {
    id: 'inference-cost',
    metric: 'Inference Cost',
    description: 'Compute cost to sustain a long-running inference session.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'cost',
  },
  {
    id: 'tokens-per-second',
    metric: 'Tokens / sec',
    description: 'Sustained generation throughput during long-context decoding.',
    unit: 'tokens/sec',
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'throughput',
  },
  {
    id: 'time-to-first-token',
    metric: 'Time to First Token',
    description: 'Latency before the first generated token is returned.',
    unit: 'ms',
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'latency',
  },
  {
    id: 'long-context-performance',
    metric: 'Long-context performance',
    description:
      'Sustained behaviour as accumulated context grows across a session.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'context',
  },
  {
    id: 'quality-retention',
    metric: 'Quality retention',
    description:
      'Output quality held relative to full-context inference as context accumulates.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'quality',
  },
]
