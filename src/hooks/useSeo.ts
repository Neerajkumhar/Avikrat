import { useEffect } from 'react'
import { brand } from '../data/brand'

export interface SeoInput {
  title: string
  description: string
  path: string
  ogType?: 'website' | 'article'
  robots?: string
  jsonLd?: Record<string, unknown>
}

const SITE_URL = 'https://avikrat.com'

/**
 * Prerender support: during the build-time server render, entry-server
 * installs a collector so the page's SeoInput is captured synchronously
 * (useEffect never runs on the server) and baked into the static HTML.
 * On the client the collector is always null and this is a no-op.
 */
let seoCollector: ((input: SeoInput) => void) | null = null

export function setSeoCollector(collector: ((input: SeoInput) => void) | null) {
  seoCollector = collector
}
const OG_IMAGE = '/img/11-og-image.png'

function upsertMeta(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

/**
 * Writes document head metadata on route change. Avoids adding
 * react-helmet-async for a single-document-app concern.
 */
export function useSeo({
  title,
  description,
  path,
  ogType = 'website',
  robots = 'index, follow',
  jsonLd,
}: SeoInput): void {
  if (seoCollector) {
    seoCollector({ title, description, path, ogType, robots, jsonLd })
  }
  useEffect(() => {
    const suffix = title.includes(brand.name) ? '' : ` - ${brand.name}`
    const fullTitle = title + suffix
    const url = `${SITE_URL}${path}`

    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', url)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}${OG_IMAGE}`)
    upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200')
    upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630')
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${SITE_URL}${OG_IMAGE}`)
    upsertMeta('meta[name="robots"]', 'name', 'robots', robots)
    upsertCanonical(url)
    const existing = document.head.querySelector('script[data-seo-jsonld]')
    if (jsonLd) {
      const script = existing ?? document.createElement('script')
      script.setAttribute('type', 'application/ld+json')
      script.setAttribute('data-seo-jsonld', '')
      script.textContent = JSON.stringify(jsonLd)
      if (!existing) document.head.appendChild(script)
    } else if (existing) {
      existing.remove()
    }
  }, [title, description, path, ogType, robots, jsonLd])
}
