import type { DataStatus } from '../types'

/**
 * Single origin for all brand and claim copy. Change copy here, never in
 * components.
 */

export const brand = {
  name: 'AVIKRAT',
  tagline: 'प्रज्ञाया नवीनं रूपम्',
  positioning: 'Toward fundamentally more efficient AI inference.',
  supportingStatement:
    'AVIKRAT is building inference infrastructure that changes how AI systems carry context — reducing the memory and compute burden of long-running workloads.',
  keyMessage: "Long context shouldn't require growing infrastructure.",
  description:
    'AVIKRAT is an India-based deep-tech company building inference infrastructure for long-context and long-running AI systems.',
  location: 'India',
  claims: [
    // `available` means verified. The two performance claims below have no
    // benchmark behind them — every slot in benchmarks.ts is still null — so
    // they are `pending` and must render through the empty-state path until
    // measured. Promote them only when real numbers exist.
    {
      id: 'efficient-inference',
      text: 'Toward fundamentally more efficient AI inference.',
      status: 'pending' as DataStatus,
    },
    {
      id: 'context-carrying',
      text: 'Inference infrastructure that changes how AI systems carry context.',
      status: 'available' as DataStatus,
    },
    {
      id: 'long-running-workloads',
      text: 'Reducing the memory and compute burden of long-running workloads.',
      status: 'pending' as DataStatus,
    },
    {
      id: 'infrastructure-scaling',
      text: "Long context shouldn't require growing infrastructure.",
      status: 'available' as DataStatus,
    },
  ],
} as const
