import { useSeo } from '../hooks/useSeo'
import { interns } from '../data/interns'
import { InternIdCard } from '../components/cards/InternIdCard'

export default function Interns() {
  useSeo({
    title: 'Interns',
    description: 'Meet the students interning with AVIKRAT as AI Model Developers.',
    path: '/interns',
  })

  return (
    <div className="min-h-[60vh] w-full bg-navy-950 text-navy-ink" data-theme="dark">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-navy-accent-bright uppercase">
            Company / Interns
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            The students interning with AVIKRAT.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy-ink-2">
            AI Model Developers from MBM University and JIET University.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[...interns].sort((a, b) => a.order - b.order).map((intern) => (
            <InternIdCard key={intern.id} intern={intern} />
          ))}
        </div>
      </div>
    </div>
  )
}
