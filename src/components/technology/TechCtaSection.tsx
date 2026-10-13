import { TechCtaBrand } from './TechCtaBrand'

/**
 * Section 07 — the close (Technology page).
 */
export function TechCtaSection() {
  return (
    <TechCtaBrand
      eyebrowTitle="07 — Next steps"
      title={
        <>
          Rethink how AI
          <br />
          carries context.
        </>
      }
      lede="The architecture is in research. Follow the work, evaluate the approach, and be part of what comes next."
      primary={{ to: '/research', label: 'Explore the Research' }}
      secondary={{ to: '/models/qwen3-1.7b', label: 'Try AVIKRAT' }}
    />
  )
}