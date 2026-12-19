import { Section } from '../layout/Section'

const STATEMENTS = [
  {
    key: 'mission',
    label: 'Mission',
    statement: 'Investigate more efficient ways to carry information through AI inference.',
  },
  {
    key: 'vision',
    label: 'Long-term vision',
    statement: 'Make inference efficiency an architectural question.',
  },
]

export function MissionVisionSection() {
  return (
    <Section tone="glass" id="mission-vision" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {STATEMENTS.map((item) => (
            <div key={item.key} className="glass-panel p-8 md:p-10">
              <p className="font-mono text-[10px] tracking-[0.28em] text-text-muted uppercase">
                {item.label}
              </p>
              <p className="mt-6 max-w-[520px] font-display text-[clamp(1.4rem,3.4vw,2.15rem)] leading-[1.25] tracking-[-0.015em] text-text-primary text-pretty">
                {item.statement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
