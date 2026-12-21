import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { Button } from '../components/buttons/Button'

export default function NotFound() {
  useSeo({
    title: 'Page not found',
    description: 'The page you were looking for does not exist.',
    path: '/404',
    robots: 'noindex, follow',
  })

  return (
    <Section>
      <PageHeader
        eyebrow="Error 404"
        title="This page doesn't exist."
        lede="The address may be mistyped, or the page may have moved. Every top-level destination is linked below."
      />

      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/" size="lg">
          Back to home
        </Button>
        <Button to="/technology" variant="secondary" size="lg">
          Technology
        </Button>
        <Button to="/contact" variant="secondary" size="lg">
          Contact
        </Button>
      </div>

      <p className="mt-12 text-sm text-text-muted">
        Think this is a mistake?{' '}
        <Link to="/contact" className="text-accent underline underline-offset-4">
          Tell us
        </Link>{' '}
        and we'll fix it. &mdash; {brand.name}
      </p>
    </Section>
  )
}
