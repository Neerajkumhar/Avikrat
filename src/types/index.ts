/**
 * Domain contracts for AVIKRAT.
 *
 * Imports nothing and is the root of the dependency graph.
 *
 * The `status` + nullable-value pairing is load-bearing: UI must render an
 * empty state unless `status === 'available'` AND the value is non-null.
 *
 * These types discourage fabrication, they do not make it impossible. Nothing
 * couples `status` to `value` — a caller may store `avikrat: 99.9` beside
 * `status: 'pending'`, and a component may render `value` into JSX without ever
 * reading `status`. What the compiler does enforce is narrower:
 *
 * - Absence is explicit: `value` is required and `undefined` is rejected, so
 *   "not measured" can only be spelled `null` — greppable, never a silent hole.
 * - `status` is a closed union, so an unrecognised state fails to compile.
 * - Every non-render read must acknowledge `null` (arithmetic, method calls).
 *   Narrowing on `status` does not clear it: after `status === 'available'`,
 *   `value` is still `string | number | null`.
 *
 * The rendering rule above is therefore review- and test-enforced, not
 * type-enforced.
 */

export type DataStatus = 'available' | 'pending' | 'research'

export interface Metric {
  value: number | string | null
  unit: string | null
  status: DataStatus
  note?: string
}

export interface Model {
  id: string
  name: string
  provider: string
  /** The open-weight base model. AVIKRAT does not claim to have trained it. */
  baseModel: string
  /** The inference architecture applied to the base model. */
  architecture: string
  parameters: Metric
  status: DataStatus
  contextLength: Metric
  benchmarkStatus: DataStatus
  summary: string
  metrics: {
    memory: Metric
    ttft: Metric
    tokensPerSecond: Metric
    inferenceCost: Metric
  }
}

export type BenchmarkCategory =
  | 'memory'
  | 'cost'
  | 'throughput'
  | 'latency'
  | 'context'
  | 'quality'

export interface Benchmark {
  id: string
  metric: string
  description: string
  unit: string | null
  /** Unmeasured until verified. Never populate speculatively. */
  baseline: number | null
  avikrat: number | null
  status: DataStatus
  category: BenchmarkCategory
}

export interface ResearchTopic {
  id: string
  title: string
  description: string
  status: DataStatus
  phase: string
}

export interface Solution {
  id: string
  title: string
  description: string
  /** Lucide icon name, resolved by the caller via a typed lookup map. */
  icon: string
  status: DataStatus
  capabilities: string[]
}

export type InquiryType =
  | 'deploy'
  | 'research'
  | 'partnership'
  | 'investor'
  | 'general'

export interface InquiryPayload {
  name: string
  email: string
  organization: string
  /** The exact label the visitor chose, preserved verbatim for the backend. */
  reason: string
  subject: string
  message: string
  /** Coarse bucket derived from `reason`, for routing/back-compat. */
  inquiryType: InquiryType
}

export interface InquiryResult {
  ok: boolean
  /** Server-issued or locally-generated acknowledgement id. Empty on failure. */
  reference: string
  /**
   * Present only when `ok` is false. Safe to display to the visitor; never
   * contains raw server output.
   */
  error?: string
  code?: 'not_configured' | 'network' | 'server'
}

export interface NavDropdownChild {
  label: string
  to: string
  description?: string
}

export interface NavItem {
  label: string
  to: string
  children?: NavDropdownChild[]
}

export interface FooterGroup {
  title: string
  links: NavItem[]
}

export interface AsyncState<T> {
  data: T | null
  error: Error | null
  loading: boolean
}
