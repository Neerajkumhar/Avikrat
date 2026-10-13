import type { Solution } from '../types'

export const solutions: Solution[] = [
  {
    id: 'ai-infrastructure',
    title: 'AI Infrastructure',
    description:
      'Inference infrastructure for teams whose workloads outgrow conventional context handling.',
    icon: 'Server',
    status: 'pending',
    capabilities: [
      'Long-running inference sessions',
      'Persistent state handling',
      'Context management',
    ],
  },
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI',
    description:
      'Sustained assistant and retrieval workloads that must hold context across an entire working session.',
    icon: 'Building2',
    status: 'pending',
    capabilities: [
      'Session-scale context',
      'Document-heavy workflows',
      'Consistent response behaviour',
    ],
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description:
      'Agents that accumulate observations across many steps, where per-step context cost compounds quickly.',
    icon: 'Workflow',
    status: 'pending',
    capabilities: [
      'Multi-step state accumulation',
      'Tool-use history retention',
      'Bounded per-step cost',
    ],
  },
  {
    id: 'long-running-ai',
    title: 'Long-running AI',
    description:
      'Processes that stay active for hours or days rather than completing within a single request.',
    icon: 'Clock',
    status: 'pending',
    capabilities: [
      'Extended session duration',
      'Stable memory footprint',
      'No unbounded state growth',
    ],
  },
  {
    id: 'edge-ai',
    title: 'Edge AI',
    description:
      'Local and constrained deployments where memory headroom, not raw compute, is the binding limit.',
    icon: 'Cpu',
    status: 'pending',
    capabilities: [
      'Reduced memory footprint',
      'Constrained-environment operation',
      'On-device feasibility',
    ],
  },
  {
    id: 'real-time-ai',
    title: 'Real-time AI',
    description:
      'Interactive systems where per-token latency compounds against the length of the session so far.',
    icon: 'Zap',
    status: 'pending',
    capabilities: [
      'Consistent per-token latency',
      'Predictable session behaviour',
      'Interactive responsiveness',
    ],
  },
]
