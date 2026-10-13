import type { Model } from '../types'

export const models: Model[] = [
  {
    id: 'qwen3-1.7b',
    name: 'Qwen3-1.7B × AVIKRAT',
    provider: 'AVIKRAT',
    baseModel: 'Qwen3-1.7B',
    architecture: 'AVIKRAT',
    parameters: { value: '1.7B', unit: 'parameters', status: 'available' },
    status: 'pending',
    contextLength: { value: null, unit: null, status: 'pending' },
    benchmarkStatus: 'pending',
    summary:
      "AVIKRAT's first model deployment will demonstrate its inference architecture using Qwen3-1.7B.",
    metrics: {
      memory: { value: null, unit: null, status: 'pending' },
      ttft: { value: null, unit: 'ms', status: 'pending' },
      tokensPerSecond: { value: null, unit: 'tokens/sec', status: 'pending' },
      inferenceCost: { value: null, unit: null, status: 'pending' },
    },
  },
]
