import type { BenchmarkCategory, DataStatus } from '../../types'
import { benchmarks } from '../../data/benchmarks'
import { TechSectionShell } from '../technology/TechSectionShell'
import { BM_SURFACE } from './benchmarksSurface'

const ROWS: { index: string; title: string; category: BenchmarkCategory }[] = [
  { index: '01', title: 'Memory Footprint', category: 'memory' },
  { index: '02', title: 'Inference Cost', category: 'cost' },
  { index: '03', title: 'Tokens per Second', category: 'throughput' },
  { index: '04', title: 'Time to First Token', category: 'latency' },
  { index: '05', title: 'Long-Context Performance', category: 'context' },
  { index: '06', title: 'Output Quality Retention', category: 'quality' },
]

function PendingTag({ tone }: { tone: 'muted' | 'electric' | 'amber' }) {
  const toneClass =
    tone === 'electric'
      ? 'border-[#0071E3]/40 bg-[#0071E3]/[0.06] text-[#0071E3]'
      : tone === 'amber'
        ? 'border-[#6E6E73]/40 bg-[#6E6E73]/[0.06] text-[#6E6E73]'
        : 'border-[#D2D2D7] bg-white/[0.02] text-[#6E6E73]'

  const dotClass =
    tone === 'electric'
      ? 'bg-[#0071E3] shadow-[0_0_8px_rgba(57,143,255,0.7)]'
      : tone === 'amber'
        ? 'bg-[#6E6E73] shadow-[0_0_8px_rgba(185,164,92,0.7)]'
        : 'bg-[#6E6E73]'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[1px] border px-2.5 py-1 ${toneClass}`}
    >
      <span aria-hidden="true" className={`h-[5px] w-[5px] rounded-[1px] ${dotClass}`} />
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">
        Pending validation
      </span>
    </span>
  )
}

/**
 * One measurement cell. Renders the verified value only when a benchmark row
 * is marked `available` and its value is non-null; otherwise it must show the
 * pending state. A cell is never allowed to presume a number.
 */
function ValueCell({
  status,
  value,
  unit,
  tone,
}: {
  status: DataStatus
  value: number | null
  unit: string | null
  tone: 'muted' | 'electric'
}) {
  if (status === 'available' && value !== null) {
    return (
      <span className="font-mono text-sm text-[#1D1D1F]">
        {value}
        {unit ? <span className="ml-1.5 text-[11px] text-[#6E6E73]">{unit}</span> : null}
      </span>
    )
  }
  return <PendingTag tone={tone} />
}

function statusLabel(status: DataStatus) {
  if (status === 'available') return 'Measured'
  if (status === 'research') return 'In research'
  if (status === 'planned') return 'Planned, later'
  return 'Pending validation'
}

/**
 * Section 02 — the same-model comparison table.
 *
 * Desktop renders a proper four-column scientific table; below `lg` it folds
 * into compact stacked comparisons (label + the two configurations side by
 * side, then status). Every value cell is driven by the `benchmarks` data —
 * all statuses 'pending', so all cells read `Pending validation`. No dashes,
 * no invented numbers.
 */
export function ComparisonSection() {
  return (
    <TechSectionShell
      id="comparison"
      index="02"
      label="Comparison"
      tone="raised"
      title="Same model. Different inference architecture."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,58px)]!"
      lede="AVIKRAT is evaluated against a conventional inference baseline using the same underlying model wherever applicable, so the difference being measured is the architecture — not the model."
      surface={BM_SURFACE}
    >
      <div className="mt-10 flex flex-col items-center justify-center gap-4">
        <img
          src="/img/07-benchmark-methodology.png"
          alt="Benchmark methodology diagram showing how persistent-state inference is measured against conventional inference."
          width={1600}
          height={800}
          className="w-full max-w-[800px] shrink-0 opacity-90 hover:opacity-100 transition-opacity"
          loading="lazy"
          decoding="async"
        />
        <p className="mt-3 text-[11px] leading-relaxed text-[#6E6E73] text-center sm:text-[12px]">
          Benchmark methodology — results pending validation.
        </p>
      </div>

      {/* Desktop: semantic table */}
      <div className="hidden lg:block mt-16">
        <table className="w-full border-collapse border-b border-white/[0.08] text-left">
          <caption className="sr-only">
            AVIKRAT benchmark dimensions, the conventional baseline, the AVIKRAT
            configuration, and current measurement status.
          </caption>
          <thead>
            <tr className="border-y border-white/[0.08]">
              <th
                scope="col"
                className="w-2/5 px-0 py-4 font-mono text-[10px] tracking-[0.2em] text-[#6E6E73] uppercase"
              >
                Evaluation dimension
              </th>
              <th
                scope="col"
                className="w-1/5 px-4 py-4 font-mono text-[10px] tracking-[0.2em] text-[#6E6E73] uppercase"
              >
                Conventional baseline
              </th>
              <th
                scope="col"
                className="w-1/5 px-4 py-4 font-mono text-[10px] tracking-[0.2em] text-[#6E6E73] uppercase"
              >
                AVIKRAT
              </th>
              <th
                scope="col"
                className="w-1/5 px-4 py-4 text-right font-mono text-[10px] tracking-[0.2em] text-[#6E6E73] uppercase"
              >
                Measurement status
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => {
              const rec = benchmarks.find((b) => b.category === row.category)
              return (
                <tr key={row.category} className="border-b border-white/[0.05] last:border-0">
                  <th scope="row" className="py-5 pr-4">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#86868B]">
                        {row.index}
                      </span>
                      <span className="font-display text-lg leading-snug font-normal tracking-[-0.01em] text-[#1D1D1F] sm:text-xl">
                        {row.title}
                      </span>
                    </span>
                  </th>
                  <td className="px-4 py-5">
                    <ValueCell
                      status={rec?.status ?? 'pending'}
                      value={rec?.baseline ?? null}
                      unit={rec?.unit ?? null}
                      tone="muted"
                    />
                  </td>
                  <td className="px-4 py-5">
                    <ValueCell
                      status={rec?.status ?? 'pending'}
                      value={rec?.avikrat ?? null}
                      unit={rec?.unit ?? null}
                      tone="electric"
                    />
                  </td>
                  <td className="px-4 py-5 text-right">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E73] uppercase">
                      {statusLabel(rec?.status ?? 'pending')}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="mt-6 max-w-[720px] text-[13px] leading-[1.7] text-[#6E6E73]">
          No measurements are published yet. A cell is filled only when a value
          is verified for both the conventional baseline and the AVIKRAT
          configuration under the same documented conditions. Nothing is
          estimated or extrapolated.
        </p>
      </div>

      {/* Mobile: compact stacked comparisons */}
      <div className="lg:hidden">
        {ROWS.map((row) => {
          const rec = benchmarks.find((b) => b.category === row.category)
          return (
            <div key={row.category} className="border-t border-white/[0.08] py-5 first:border-t-0 first:pt-0">
              <h3>
                <span className="block font-mono text-[10px] leading-none tracking-[0.14em] text-[#86868B]">
                  {row.index}
                </span>
                <span className="mt-2 block font-display text-lg leading-snug font-normal tracking-[-0.02em] text-[#1D1D1F]">
                  {row.title}
                </span>
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.16em] text-[#6E6E73] uppercase">
                    Conventional baseline
                  </p>
                  <div className="mt-2">
                    <ValueCell
                      status={rec?.status ?? 'pending'}
                      value={rec?.baseline ?? null}
                      unit={rec?.unit ?? null}
                      tone="muted"
                    />
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-[0.16em] text-[#6E6E73] uppercase">
                    AVIKRAT
                  </p>
                  <div className="mt-2">
                    <ValueCell
                      status={rec?.status ?? 'pending'}
                      value={rec?.avikrat ?? null}
                      unit={rec?.unit ?? null}
                      tone="electric"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <p className="font-mono text-[9px] tracking-[0.16em] text-[#6E6E73] uppercase">
                  Measurement status
                </p>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E73] uppercase">
                  {statusLabel(rec?.status ?? 'pending')}
                </span>
              </div>
            </div>
          )
        })}
        <p className="mt-6 text-[13px] leading-[1.7] text-[#6E6E73]">
          No measurements are published yet. A cell is filled only when a value
          is verified for both configurations under the same documented
          conditions.
        </p>
      </div>
    </TechSectionShell>
  )
}