import { SectionShell } from './SectionShell'
import { benchmarks } from '../../data/benchmarks'
import type { Benchmark } from '../../types'

/**
 * Display names for the evaluation dimensions. The shared `benchmarks` data
 * (which also feeds the /benchmarks page) keeps its own metric labels; this
 * section presents the same six categories under the wording used in the
 * evaluation table. Mapping by id — rather than editing the data — keeps the
 * two surfaces in sync without changing the data's contract.
 */
const DIMENSION_LABEL: Record<string, string> = {
  memory: 'Memory footprint',
  'inference-cost': 'Inference cost',
  'tokens-per-second': 'Generation throughput',
  'time-to-first-token': 'Time to first token',
  'long-context-performance': 'Long-context performance',
  'quality-retention': 'Output quality retention',
}

/**
 * A value cell states a figure only once the row is verified; until then it
 * says, in words, that the measurement is pending. The empty state is the
 * designed default rather than a patch, so nothing on screen can be mistaken
 * for a measurement and there are no dashed placeholder fields to read as
 * broken UI.
 */
function valueLabel(row: Benchmark, key: 'baseline' | 'avikrat') {
  const value = row[key]
  return row.status === 'available' && value !== null ? String(value) : 'Pending'
}

function statusLabel(row: Benchmark) {
  return row.status === 'available' ? 'Measured' : 'Not yet measured'
}

/**
 * One research evaluation table. On desktop it is a conventional semantic table
 * (one header row, horizontal rules, a single faint separator before AVIKRAT).
 * Below `md` the same markup collapses to stacked comparisons per dimension —
 * the header row is hidden and each cell carries its own inline label — so the
 * table never forces horizontal page overflow.
 */
function EvaluationTable() {
  return (
    <table className="block w-full border-collapse text-left md:table">
      <caption className="sr-only">
        AVIKRAT evaluation matrix: dimensions, conventional baseline and AVIKRAT
        values, and current measurement status
      </caption>

      <thead className="hidden md:table-header-group">
        <tr className="border-b border-white/15">
          <th scope="col" className="py-4 pr-6 text-[13px] font-medium text-slate-400">
            Evaluation dimension
          </th>
          <th scope="col" className="py-4 pr-6 text-[13px] font-medium text-slate-400">
            Conventional baseline
          </th>
          <th
            scope="col"
            className="border-l border-white/[0.07] py-4 pl-6 text-[13px] font-medium text-blue-300"
          >
            AVIKRAT
          </th>
          <th scope="col" className="py-4 pl-6 text-[13px] font-medium text-slate-400">
            Status
          </th>
        </tr>
      </thead>

      <tbody className="block md:table-row-group">
        {benchmarks.map((row) => (
          <tr key={row.id} className="block border-b border-white/10 md:table-row">
            <th
              scope="row"
              className="block pt-6 pb-2 text-sm font-medium text-white md:table-cell md:py-5 md:pr-6"
            >
              {DIMENSION_LABEL[row.id] ?? row.metric}
            </th>

            <td className="block py-1.5 text-sm text-slate-400 md:table-cell md:py-5 md:pr-6">
              <span className="block text-xs text-slate-400 md:hidden">
                Conventional baseline
              </span>
              {valueLabel(row, 'baseline')}
            </td>

            <td className="block py-1.5 text-sm text-slate-400 md:table-cell md:border-l md:border-white/[0.07] md:py-5 md:pl-6">
              <span className="block text-xs text-slate-400 md:hidden">AVIKRAT</span>
              {valueLabel(row, 'avikrat')}
            </td>

            <td className="block py-1.5 pb-6 text-sm text-slate-400 md:table-cell md:py-5 md:pl-6">
              <span className="block text-xs text-slate-400 md:hidden">Status</span>
              {statusLabel(row)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/**
 * Section 6 — benchmarks.
 *
 * A single wide evaluation table, set the way a technical evaluation page would
 * set it: readable column headings, one accent on the AVIKRAT column, light
 * horizontal rules, no per-cell boxes and no fabricated figures. The section is
 * the easiest place on the site to imply results that were never measured, so
 * it is built to make that impossible rather than to look finished.
 */
export function BenchmarksSection() {
  return (
    <SectionShell
      id="benchmarks"
      index="05"
      label="Benchmarks"
      title="Proof lives in the numbers."
      lede="We evaluate AVIKRAT against conventional inference on the same model, using transparent and reproducible methods. Results will be published as they are validated."
      tone="raised"
      glow="left"
    >
      <EvaluationTable />

      <div className="mt-16 border-t border-white/10 pt-8">
        <p className="text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">
          Methodology
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400 text-pretty">
          Comparisons will use the same base model and documented evaluation
          conditions. Memory usage, inference cost, throughput, latency,
          long-context behavior, and output quality will be assessed before
          performance claims are made.
        </p>
      </div>

      <div className="mt-10 flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-[7px] h-[5px] w-[5px] shrink-0 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.85)]"
        />
        <p className="text-sm leading-6 text-slate-300">
          <span className="text-white">Current status:</span> Production-scale
          validation in development.
        </p>
      </div>
    </SectionShell>
  )
}
