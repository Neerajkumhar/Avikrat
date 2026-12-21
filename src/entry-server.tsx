import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutesRoot } from './App'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { setSeoCollector, type SeoInput } from './hooks/useSeo'

/**
 * Build-time prerender entry. scripts/prerender.mjs imports the SSR
 * bundle built from this file and renders every indexable route to
 * static HTML. The page's useSeo input is captured via the collector
 * (effects do not run during server rendering) so the prerender script
 * can bake route-specific title/meta/canonical/OG into the HTML head.
 */
export function render(url: string): { html: string; seo: SeoInput | null } {
  let seo: SeoInput | null = null
  setSeoCollector((input) => {
    seo = input
  })
  try {
    const html = renderToString(
      <StaticRouter location={url}>
        <ScrollToTop />
        <AppRoutesRoot />
      </StaticRouter>,
    )
    return { html, seo }
  } finally {
    setSeoCollector(null)
  }
}
