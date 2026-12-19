import { Section } from '../layout/Section'

export function FeaturesSection() {
  const features = [
    {
      title: 'Long-context inference',
      body: 'Carry extensive context without growing memory or compute in proportion to prompt length.',
    },
    {
      title: 'Memory-efficient runtime',
      body: 'An inference architecture that separates historical information from the active local context used during decoding.',
    },
    {
      title: 'Long-running workloads',
      body: 'Reduce the memory and compute burden of persistent-state AI systems over extended inference sessions.',
    },
  ]

  return (
    <Section tone="sunken">
      <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="glass-panel p-8 md:p-10"
          >
            <h3 className="font-display font-normal text-lg md:text-xl leading-tight text-text-primary mb-3">
              {feature.title}
            </h3>
            <p className="text-text-secondary leading-relaxed">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
