import { TechCtaBrand } from './TechCtaBrand'

export function TechCtaSection() {
  return (
    <TechCtaBrand
      eyebrowTitle="06 — Next steps"
      title={
        <>
          Rethink how AI<br />carries context.
        </>
      }
      lede="The architecture is in research. Follow the work, evaluate the approach, and be part of what comes next."
      primary={{ to: '/research', label: 'Explore the Research' }}
      secondary={{ to: '/models/qwen3-1.7b', label: 'See the prototype' }}
    />
  )
}
